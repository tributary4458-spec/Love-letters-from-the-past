// Physical-modeling & acoustic formant synthesis helpers for realistic Web Audio instruments.
// Produces cached Karplus-Strong plucked strings, stretched-inharmonic acoustic pianos,
// custom PeriodicWave wavetables, and parallel acoustic formant resonators.

export type PianoVariant = 'classical-piano' | 'fortepiano' | 'feltpiano';
export type PluckedVariant = 'spanish-guitar' | 'guitar' | 'harpsichord' | 'santoor' | 'sitar';

export interface InstrumentWaveBank {
  glottal: PeriodicWave;
  brass: PeriodicWave;
  bamboo: PeriodicWave;
  reed: PeriodicWave;
  bowed: PeriodicWave;
}

const MAX_BUFFER_CACHE = 260;

export function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function createInstrumentWaveBank(ctx: AudioContext): InstrumentWaveBank {
  const harmonics = 24;

  const makeWave = (fn: (n: number) => number): PeriodicWave => {
    const real = new Float32Array(harmonics + 1);
    const imag = new Float32Array(harmonics + 1);
    for (let n = 1; n <= harmonics; n++) {
      imag[n] = fn(n);
    }
    return ctx.createPeriodicWave(real, imag, { disableNormalization: false });
  };

  return {
    // Rosenberg-like glottal pulse for warm closed-mouth humming
    glottal: makeWave((n) => (n <= 10 ? 1 / Math.pow(n, 2.2) : 0)),
    // Lip-reed brass spectrum with natural warmth in harmonics 2-6
    brass: makeWave((n) => {
      const bellBoost = n >= 2 && n <= 5 ? 1.18 : 1.0;
      return (bellBoost / Math.pow(n, 1.18)) * Math.exp(-n * 0.06);
    }),
    // Hollow cylindrical bamboo bore
    bamboo: makeWave((n) => {
      if (n === 1) return 1.0;
      if (n === 2) return 0.3;
      if (n === 3) return 0.13;
      if (n === 4) return 0.045;
      return 0;
    }),
    // Free-reed harmonica / harmonium harmonic balance
    reed: makeWave((n) => {
      const oddLift = n % 2 === 1 ? 1.15 : 0.85;
      return (oddLift / Math.pow(n, 1.08)) * Math.exp(-n * 0.04);
    }),
    // Bowed Helmholtz string spectrum
    bowed: makeWave((n) => (1 / Math.pow(n, 1.32)) * Math.exp(-n * 0.035))
  };
}

/**
 * Simple seeded PRNG so cached physical buffers sound organically varied yet deterministic.
 */
function createRng(seed: number): () => number {
  let s = seed | 0 || 1337;
  return () => {
    s = (s * 1664525 + 1013904223) | 0;
    return ((s >>> 0) / 4294967296) * 2 - 1;
  };
}

/**
 * Apply a smooth 2-pole resonant wooden body warmth filter (biquad bandpass blend + gentle warmth)
 * directly to a rendered mono buffer for authentic acoustic wood resonance.
 */
function applyAcousticBody(
  samples: Float32Array,
  sampleRate: number,
  bodyFreqHz: number,
  bodyGain: number,
  airFreqHz: number,
  airGain: number
): void {
  const len = samples.length;

  // Resonant body bandpass IIR #1 (top-plate resonance)
  const w1 = (2 * Math.PI * bodyFreqHz) / sampleRate;
  const q1 = 2.6;
  const alpha1 = Math.sin(w1) / (2 * q1);
  const cos1 = Math.cos(w1);
  const a0_1 = 1 + alpha1;
  const b0_1 = alpha1 / a0_1;
  const b2_1 = -alpha1 / a0_1;
  const a1_1 = (-2 * cos1) / a0_1;
  const a2_1 = (1 - alpha1) / a0_1;

  // Resonant body bandpass IIR #2 (Helmholtz air cavity resonance)
  const w2 = (2 * Math.PI * airFreqHz) / sampleRate;
  const q2 = 2.2;
  const alpha2 = Math.sin(w2) / (2 * q2);
  const cos2 = Math.cos(w2);
  const a0_2 = 1 + alpha2;
  const b0_2 = alpha2 / a0_2;
  const b2_2 = -alpha2 / a0_2;
  const a1_2 = (-2 * cos2) / a0_2;
  const a2_2 = (1 - alpha2) / a0_2;

  let x1_1 = 0,
    x2_1 = 0,
    y1_1 = 0,
    y2_1 = 0;
  let x1_2 = 0,
    x2_2 = 0,
    y1_2 = 0,
    y2_2 = 0;

  for (let i = 0; i < len; i++) {
    const x = samples[i];
    const r1 = b0_1 * x + b2_1 * x2_1 - a1_1 * y1_1 - a2_1 * y2_1;
    x2_1 = x1_1;
    x1_1 = x;
    y2_1 = y1_1;
    y1_1 = r1;

    const r2 = b0_2 * x + b2_2 * x2_2 - a1_2 * y1_2 - a2_2 * y2_2;
    x2_2 = x1_2;
    x1_2 = x;
    y2_2 = y1_2;
    y1_2 = r2;

    samples[i] = x * 0.78 + r1 * bodyGain + r2 * airGain;
  }
}

export class RealisticInstrumentBuffers {
  private cache = new Map<string, AudioBuffer>();

  private putCache(key: string, buffer: AudioBuffer): AudioBuffer {
    if (this.cache.size >= MAX_BUFFER_CACHE) {
      const oldest = this.cache.keys().next().value;
      if (oldest) this.cache.delete(oldest);
    }
    this.cache.set(key, buffer);
    return buffer;
  }

  /**
   * Renders a physically inspired stretched-inharmonic trichord acoustic piano note
   * with felt hammer impact and wooden soundboard body resonance.
   */
  public getPianoBuffer(
    ctx: AudioContext,
    variant: PianoVariant,
    midi: number,
    isMelody: boolean
  ): AudioBuffer {
    const key = `piano:${variant}:${midi}:${isMelody ? 1 : 0}`;
    const existing = this.cache.get(key);
    if (existing) return existing;

    const sr = ctx.sampleRate;
    const f0 = midiToFreq(midi);
    const durationSec = variant === 'fortepiano' ? 2.1 : midi < 52 ? 3.4 : 2.6;
    const len = Math.floor(sr * durationSec);
    const buffer = ctx.createBuffer(1, len, sr);
    const data = buffer.getChannelData(0);

    const rng = createRng(midi * 97 + variant.length * 13);

    // Physical string stiffness inharmonicity B
    const inharmonicity =
      variant === 'feltpiano'
        ? 0.00011
        : variant === 'fortepiano'
          ? 0.00022
          : 0.00016 * Math.pow(f0 / 261.6, 0.35);

    const partialCount =
      variant === 'feltpiano' ? (isMelody ? 5 : 4) : variant === 'fortepiano' ? 8 : isMelody ? 9 : 7;

    // 3 unison strings on classical-piano (slightly detuned for lush piano chorus)
    const unisonDetunes =
      variant === 'classical-piano'
        ? [-0.00045, 0, 0.00052]
        : variant === 'feltpiano'
          ? [-0.00035, 0.0004]
          : [0, 0.00035];

    const partialAmps: number[] = [];
    const partialDecays: number[] = [];
    const partialFreqs: number[] = [];

    for (let k = 1; k <= partialCount; k++) {
      const stretch = Math.sqrt(1 + inharmonicity * k * k);
      const fk = f0 * k * stretch;
      if (fk > sr * 0.42) break;

      const brightness =
        variant === 'feltpiano'
          ? Math.pow(k, -2.05)
          : variant === 'fortepiano'
            ? Math.pow(k, -1.28)
            : Math.pow(k, isMelody ? -1.42 : -1.62);

      // High partials decay substantially faster than the singing fundamental
      const decaySec =
        (variant === 'fortepiano' ? 1.55 : 2.45) / (1 + 0.55 * (k - 1) * Math.pow(f0 / 261.6, 0.25));

      partialFreqs.push(fk);
      partialAmps.push(brightness);
      partialDecays.push(decaySec);
    }

    // Felt-and-wood hammer thump parameters
    const hammerCutoff = variant === 'feltpiano' ? 320 : variant === 'fortepiano' ? 820 : 560;
    const hammerGain = variant === 'feltpiano' ? 0.24 : variant === 'fortepiano' ? 0.16 : 0.2;
    let hammerState = 0;
    const hammerCoeff = Math.exp((-2 * Math.PI * hammerCutoff) / sr);

    const attackSamples = Math.floor(sr * (variant === 'feltpiano' ? 0.014 : 0.0055));
    const fadeOutSamples = Math.floor(sr * 0.18);

    // Precompute phase steps for speed
    const activePartials = partialFreqs.length;
    const phases = new Float32Array(activePartials * unisonDetunes.length);
    for (let i = 0; i < phases.length; i++) {
      phases[i] = (rng() + 1) * 0.12; // slight natural phase scatter across unison strings
    }

    for (let i = 0; i < len; i++) {
      const t = i / sr;
      let sample = 0;

      for (let p = 0; p < activePartials; p++) {
        const amp = partialAmps[p] * Math.exp(-t / partialDecays[p]);
        if (amp < 0.0002) continue;

        let pSum = 0;
        for (let u = 0; u < unisonDetunes.length; u++) {
          const idx = p * unisonDetunes.length + u;
          const step = (2 * Math.PI * partialFreqs[p] * (1 + unisonDetunes[u])) / sr;
          phases[idx] += step;
          pSum += Math.sin(phases[idx]);
        }
        sample += (pSum / unisonDetunes.length) * amp;
      }

      // Soft wool hammer knock during the first 35ms
      if (t < 0.045) {
        const noise = rng();
        hammerState = hammerState * hammerCoeff + noise * (1 - hammerCoeff);
        const hammerEnv = Math.exp(-t / 0.011) * hammerGain;
        sample += hammerState * hammerEnv;
      }

      // Attack smoothing + gentle tail release
      let env = 1;
      if (i < attackSamples) {
        env = i / attackSamples;
      } else if (i > len - fadeOutSamples) {
        env = Math.max(0, (len - i) / fadeOutSamples);
      }

      data[i] = sample * env * 0.42;
    }

    // Wooden soundboard resonance
    applyAcousticBody(
      data,
      sr,
      variant === 'fortepiano' ? 320 : 210,
      0.24,
      variant === 'feltpiano' ? 115 : 138,
      0.18
    );

    return this.putCache(key, buffer);
  }

  /**
   * Renders a fractional-delay Karplus-Strong physical plucked/hammered string
   * with wooden acoustic body resonance (guitar, Spanish nylon guitar, harpsichord, santoor, sitar).
   */
  public getPluckedBuffer(
    ctx: AudioContext,
    variant: PluckedVariant,
    midi: number,
    isMelody: boolean
  ): AudioBuffer {
    const key = `plucked:${variant}:${midi}:${isMelody ? 1 : 0}`;
    const existing = this.cache.get(key);
    if (existing) return existing;

    const sr = ctx.sampleRate;
    const f0 = midiToFreq(midi);
    const durationSec =
      variant === 'harpsichord' ? 1.85 : variant === 'sitar' ? 2.6 : variant === 'santoor' ? 2.3 : 2.4;
    const len = Math.floor(sr * durationSec);
    const buffer = ctx.createBuffer(1, len, sr);
    const data = buffer.getChannelData(0);

    const rng = createRng(midi * 131 + variant.length * 37);

    const renderSingleString = (
      freq: number,
      target: Float32Array,
      ampScale: number,
      seedOffset: number
    ) => {
      const localRng = createRng(midi * 73 + seedOffset);
      // Exact fractional delay length including 0.5 sample lowpass group delay compensation
      const exactPeriod = sr / freq - 0.5;
      const delayLen = Math.max(4, Math.floor(exactPeriod));
      const frac = exactPeriod - delayLen;
      const ring = new Float32Array(delayLen + 2);

      // Excitation shaping (pluck brightness & pick-position comb filter)
      const excCutoff =
        variant === 'spanish-guitar'
          ? isMelody
            ? 2300
            : 1650
          : variant === 'harpsichord'
            ? 4600
            : variant === 'santoor'
              ? 3600
              : variant === 'sitar'
                ? 3300
                : 2900;
      const excCoeff = Math.exp((-2 * Math.PI * excCutoff) / sr);
      let lp = 0;

      const pickRatio =
        variant === 'spanish-guitar'
          ? 0.21
          : variant === 'harpsichord'
            ? 0.1
            : variant === 'santoor'
              ? 0.14
              : variant === 'sitar'
                ? 0.18
                : 0.16;
      const pickDelay = Math.max(1, Math.round(delayLen * pickRatio));
      const rawExc = new Float32Array(delayLen);

      for (let i = 0; i < delayLen; i++) {
        // Warm flesh/nail or mallet impulse + filtered noise
        const thumbBump = Math.sin((Math.PI * i) / delayLen) * (variant === 'spanish-guitar' ? 0.35 : 0.18);
        const white = localRng();
        lp = lp * excCoeff + white * (1 - excCoeff);
        rawExc[i] = lp * 0.88 + thumbBump;
      }
      for (let i = 0; i < delayLen; i++) {
        const delayed = i >= pickDelay ? rawExc[i - pickDelay] : 0;
        ring[i] = rawExc[i] - delayed * 0.65;
      }

      // Loop damping: controls string brightness decay & sustain length
      const brightness =
        variant === 'spanish-guitar'
          ? 0.36
          : variant === 'harpsichord'
            ? 0.22
            : variant === 'santoor'
              ? 0.25
              : variant === 'sitar'
                ? 0.28
                : 0.3;
      const decayFeedback =
        variant === 'harpsichord'
          ? 0.9945
          : variant === 'sitar'
            ? 0.9972
            : variant === 'santoor'
              ? 0.9964
              : 0.9968;
      // Scale feedback slightly for high notes so upper frets don't die unnaturally fast
      const pitchFeedback = Math.min(0.9986, decayFeedback + (midi - 60) * 0.000045);

      let ptr = 0;
      let prevSample = 0;
      let allpassPrevIn = 0;
      let allpassPrevOut = 0;
      const apCoeff = (1 - frac) / (1 + frac);

      for (let i = 0; i < len; i++) {
        const curr = ring[ptr];
        // First-order all-pass interpolation for dead-accurate tuning
        const interp = apCoeff * (curr - allpassPrevOut) + allpassPrevIn;
        allpassPrevIn = curr;
        allpassPrevOut = interp;

        // Weighted two-point string damping filter
        let filtered = (1 - brightness) * interp + brightness * prevSample;
        prevSample = interp;

        // Sitar curved jawari bridge non-linearity: blooms upper harmonics organically
        if (variant === 'sitar') {
          filtered = filtered * 0.86 + Math.tanh(filtered * 1.45) * 0.14;
        }

        ring[ptr] = filtered * pitchFeedback;
        ptr = (ptr + 1) % delayLen;

        target[i] += interp * ampScale;
      }
    };

    if (variant === 'santoor') {
      // Doubled shimmering steel course (slight detune + tiny mallet bounce)
      renderSingleString(f0, data, 0.32, 11);
      renderSingleString(f0 * 1.0021, data, 0.28, 29);
    } else if (variant === 'sitar') {
      // Main singing chikari/baj string + subtle octave sympathetic resonance
      renderSingleString(f0, data, 0.36, 7);
      renderSingleString(f0 * 2.0015, data, 0.11, 53);
    } else if (variant === 'spanish-guitar') {
      renderSingleString(f0, data, 0.44, Math.round(rng() * 100));
    } else {
      renderSingleString(f0, data, 0.4, Math.round(rng() * 100));
    }

    // Smooth initial 2.5ms pluck edge & fade out tail cleanly
    const attackSamples = Math.floor(sr * (variant === 'spanish-guitar' ? 0.003 : 0.0018));
    const fadeOutSamples = Math.floor(sr * 0.22);
    for (let i = 0; i < len; i++) {
      let env = 1;
      if (i < attackSamples) env = i / attackSamples;
      else if (i > len - fadeOutSamples) env = Math.max(0, (len - i) / fadeOutSamples);
      data[i] *= env;
    }

    // Resonant wooden acoustic chamber
    if (variant === 'spanish-guitar') {
      applyAcousticBody(data, sr, 205, 0.34, 98, 0.28);
    } else if (variant === 'guitar') {
      applyAcousticBody(data, sr, 235, 0.28, 112, 0.22);
    } else if (variant === 'sitar') {
      applyAcousticBody(data, sr, 390, 0.32, 145, 0.2);
    } else if (variant === 'santoor') {
      applyAcousticBody(data, sr, 460, 0.26, 175, 0.16);
    } else if (variant === 'harpsichord') {
      applyAcousticBody(data, sr, 340, 0.22, 150, 0.14);
    }

    return this.putCache(key, buffer);
  }
}
