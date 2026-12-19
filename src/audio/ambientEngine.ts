import type { MusicMood } from '../data/letters';
import {
  createInstrumentWaveBank,
  midiToFreq,
  RealisticInstrumentBuffers,
  type InstrumentWaveBank,
  type PianoVariant,
  type PluckedVariant
} from './realisticInstruments';

export type KeystrokeSoundStyle = 'quill' | 'typewriter' | 'silent';

export type ScoreVoiceOverride =
  | 'auto'
  | 'classical-piano'
  | 'trumpet'
  | 'muted-trumpet'
  | 'harmonica'
  | 'choral-humming'
  | 'spanish-guitar'
  | 'sitar'
  | 'bansuri'
  | 'santoor'
  | 'harmonium';

export interface ScoreVoiceOption {
  id: ScoreVoiceOverride;
  label: string;
}

export const SCORE_VOICE_OPTIONS: ScoreVoiceOption[] = [
  { id: 'auto', label: 'Period Score' },
  { id: 'classical-piano', label: 'Classical Grand Piano' },
  { id: 'trumpet', label: 'Classical Trumpet' },
  { id: 'muted-trumpet', label: 'Muted Jazz Trumpet' },
  { id: 'harmonica', label: 'Folk & Blues Harmonica' },
  { id: 'choral-humming', label: 'Choral Voices Humming' },
  { id: 'spanish-guitar', label: 'Spanish Guitar' },
  { id: 'sitar', label: 'Indian Sitar & Tabla' },
  { id: 'bansuri', label: 'Indian Bansuri Flute' },
  { id: 'santoor', label: 'Kashmiri Santoor' },
  { id: 'harmonium', label: 'Indian Harmonium' }
];

export interface MusicTransitionState {
  movementIndex: number; // 0, 1, 2
  movementLabel: string;
  isTransitioning: boolean;
  scoreVoice: ScoreVoiceOverride;
}

type InstrumentTimbre =
  | 'fortepiano'
  | 'classical-piano'
  | 'trumpet'
  | 'muted-trumpet'
  | 'harmonica'
  | 'choral-humming'
  | 'strings'
  | 'harpsichord'
  | 'feltpiano'
  | 'guitar'
  | 'spanish-guitar'
  | 'bansuri'
  | 'santoor'
  | 'sitar'
  | 'harmonium'
  | 'rhodes';

type TablaPattern = 'tintal' | 'dadra' | 'pahadi';

interface ScoreMovement {
  name: string;
  chords: number[][];
  melody: (number | null)[];
  counterMelody?: (number | null)[];
  tempoMultiplier?: number;
  padWarmth?: number; // 0..1 soft string/warmth bloom underneath
}

interface ScoreDefinition {
  tempoMs: number;
  timbre: InstrumentTimbre;
  foley: 'wind' | 'rain' | 'hearth' | 'garden';
  droneNote?: number;
  tablaPattern?: TablaPattern;
  movements: [ScoreMovement, ScoreMovement, ScoreMovement];
}

const SCORES: Record<MusicMood, ScoreDefinition> = {
  'regency-nocturne': {
    tempoMs: 780,
    timbre: 'fortepiano',
    foley: 'wind',
    movements: [
      {
        name: 'I · Candlelit Opening',
        chords: [
          [51, 55, 58, 63],
          [48, 55, 60, 63],
          [44, 51, 56, 60],
          [46, 53, 58, 62]
        ],
        melody: [75, null, 74, 72, 70, null, 67, 68, 70, null, 72, null, 70, 68, 67, null],
        padWarmth: 0.12
      },
      {
        name: 'II · Moonlit Modulations',
        chords: [
          [48, 55, 60, 67],
          [44, 51, 56, 63],
          [43, 50, 55, 62],
          [46, 53, 58, 65]
        ],
        melody: [79, null, 77, 75, 74, 75, 72, null, 74, null, 75, 77, 79, null, 77, null],
        counterMelody: [63, null, null, 67, 68, null, null, 65, 67, null, null, 70, 72, null, 70, null],
        tempoMultiplier: 0.96,
        padWarmth: 0.45
      },
      {
        name: 'III · Hampstead Postscript',
        chords: [
          [44, 51, 56, 63],
          [46, 53, 58, 62],
          [51, 55, 58, 67],
          [51, 55, 58, 63]
        ],
        melody: [72, null, 74, 75, null, 74, 72, 70, 68, null, 67, null, 70, 68, 67, null],
        tempoMultiplier: 1.06,
        padWarmth: 0.28
      }
    ]
  },
  'viennese-adagio': {
    tempoMs: 920,
    timbre: 'strings',
    foley: 'rain',
    movements: [
      {
        name: 'I · Dawn Penciled Lines',
        chords: [
          [49, 56, 61, 64],
          [45, 52, 57, 61],
          [42, 49, 54, 57],
          [44, 51, 56, 60]
        ],
        melody: [68, null, 69, null, 73, null, 71, 69, 68, null, 64, null, 66, 68, 63, null],
        padWarmth: 0.2
      },
      {
        name: 'II · Swell of Longing',
        chords: [
          [45, 52, 57, 64],
          [47, 54, 59, 63],
          [49, 56, 61, 64],
          [44, 51, 56, 63]
        ],
        melody: [76, null, 75, 73, 71, null, 73, 75, 76, null, 78, 76, 75, null, 73, null],
        counterMelody: [64, null, null, 68, 66, null, null, 68, 69, null, null, 71, 68, null, null, null],
        tempoMultiplier: 0.94,
        padWarmth: 0.55
      },
      {
        name: 'III · Ever Thine Cadence',
        chords: [
          [42, 49, 54, 61],
          [44, 51, 56, 60],
          [49, 56, 61, 64],
          [49, 56, 61, 68]
        ],
        melody: [73, null, 71, 69, 68, null, 66, 64, 66, null, 68, null, 69, 68, 64, null],
        tempoMultiplier: 1.05,
        padWarmth: 0.35
      }
    ]
  },
  'beethoven-sonata': {
    tempoMs: 880,
    timbre: 'classical-piano',
    foley: 'rain',
    movements: [
      {
        name: 'I · Moonlight Arpeggio',
        chords: [
          [49, 56, 61, 64],
          [47, 56, 61, 64],
          [45, 52, 57, 61],
          [44, 51, 56, 60]
        ],
        melody: [null, null, 68, null, 68, null, 68, 69, 68, null, 66, 64, 66, null, 63, null],
        padWarmth: 0.24
      },
      {
        name: 'II · Appassionata Swell',
        chords: [
          [45, 52, 57, 64],
          [47, 54, 59, 63],
          [49, 56, 61, 64],
          [44, 51, 56, 63]
        ],
        melody: [76, null, 75, 73, 71, null, 73, 75, 76, null, 78, 76, 75, null, 73, null],
        counterMelody: [64, null, null, 68, 66, null, null, 68, 69, null, null, 71, 68, null, null, null],
        tempoMultiplier: 0.93,
        padWarmth: 0.45
      },
      {
        name: 'III · Immortal Beloved Resolve',
        chords: [
          [42, 49, 54, 61],
          [44, 51, 56, 60],
          [49, 56, 61, 64],
          [49, 56, 61, 68]
        ],
        melody: [73, null, 71, 69, 68, null, 66, 64, 66, null, 68, null, 69, 68, 64, null],
        tempoMultiplier: 1.05,
        padWarmth: 0.34
      }
    ]
  },
  'colonial-harpsichord': {
    tempoMs: 680,
    timbre: 'harpsichord',
    foley: 'hearth',
    movements: [
      {
        name: 'I · Braintree Morning',
        chords: [
          [43, 50, 55, 59],
          [48, 55, 60, 64],
          [45, 52, 57, 60],
          [50, 54, 57, 62]
        ],
        melody: [71, 74, 72, 71, 69, 67, 69, 71, 72, 76, 74, 72, 71, 69, 67, null],
        padWarmth: 0.08
      },
      {
        name: 'II · Hearthside Gavotte',
        chords: [
          [48, 55, 60, 64],
          [47, 52, 59, 62],
          [45, 52, 57, 64],
          [50, 57, 62, 66]
        ],
        melody: [76, 74, 72, 74, 76, 79, 78, 76, 74, 76, 74, 72, 71, 72, 74, null],
        counterMelody: [64, null, 67, null, 69, null, 67, null, 66, null, 69, null, 67, null, 66, null],
        tempoMultiplier: 0.95,
        padWarmth: 0.3
      },
      {
        name: 'III · Tenderest Regards',
        chords: [
          [45, 52, 57, 60],
          [50, 54, 57, 62],
          [43, 50, 55, 62],
          [43, 50, 55, 59]
        ],
        melody: [74, 72, 71, 69, 67, 69, 71, null, 72, 71, 69, 67, 66, 67, 71, null],
        tempoMultiplier: 1.04,
        padWarmth: 0.2
      }
    ]
  },
  'prague-nocturne': {
    tempoMs: 960,
    timbre: 'feltpiano',
    foley: 'rain',
    movements: [
      {
        name: 'I · Rain on Marble',
        chords: [
          [50, 57, 61, 66],
          [43, 50, 54, 59],
          [47, 54, 59, 62],
          [45, 52, 57, 61]
        ],
        melody: [null, 69, 73, 71, 69, null, 66, 67, 69, null, 62, null, 66, 69, 64, null],
        padWarmth: 0.16
      },
      {
        name: 'II · Gaslamps Along Vltava',
        chords: [
          [47, 54, 59, 66],
          [43, 50, 54, 62],
          [50, 57, 61, 66],
          [45, 52, 57, 64]
        ],
        melody: [74, null, 73, 71, 74, null, 78, 76, 74, null, 73, 71, 69, null, 71, null],
        counterMelody: [62, null, null, 66, 67, null, null, 69, 66, null, null, 64, 62, null, null, null],
        tempoMultiplier: 0.94,
        padWarmth: 0.45
      },
      {
        name: 'III · Midnight Stillness',
        chords: [
          [43, 50, 54, 59],
          [45, 52, 57, 61],
          [50, 57, 61, 66],
          [50, 57, 62, 66]
        ],
        melody: [71, null, 69, 67, 66, null, 64, 62, 66, null, 69, null, 66, null, 62, null],
        tempoMultiplier: 1.07,
        padWarmth: 0.3
      }
    ]
  },
  'victorian-piano': {
    tempoMs: 840,
    timbre: 'classical-piano',
    foley: 'garden',
    movements: [
      {
        name: 'I · Conservatory Jasmine',
        chords: [
          [41, 48, 53, 57],
          [50, 57, 60, 65],
          [46, 53, 58, 62],
          [48, 55, 58, 64]
        ],
        melody: [69, null, 72, 70, 69, 65, null, 67, 69, null, 74, 72, 70, null, 69, null],
        padWarmth: 0.15
      },
      {
        name: 'II · Twilight Fireflies',
        chords: [
          [46, 53, 58, 65],
          [48, 55, 60, 64],
          [45, 52, 57, 64],
          [50, 57, 60, 65]
        ],
        melody: [74, null, 76, 77, 76, 74, 72, null, 74, null, 72, 70, 69, 70, 72, null],
        counterMelody: [62, null, null, 65, 64, null, null, 67, 65, null, null, 64, 62, null, null, null],
        tempoMultiplier: 0.95,
        padWarmth: 0.42
      },
      {
        name: 'III · Courage & Tenderness',
        chords: [
          [46, 53, 58, 62],
          [48, 55, 58, 64],
          [41, 48, 53, 60],
          [41, 48, 53, 57]
        ],
        melody: [70, null, 72, 74, 72, null, 70, 69, 67, null, 69, 67, 65, null, 69, null],
        tempoMultiplier: 1.05,
        padWarmth: 0.25
      }
    ]
  },
  'coyoacan-guitar': {
    tempoMs: 690,
    timbre: 'spanish-guitar',
    foley: 'garden',
    movements: [
      {
        name: 'I · Blue Wall Serenata',
        chords: [
          [45, 52, 57, 60],
          [41, 48, 53, 57],
          [43, 50, 55, 59],
          [40, 47, 52, 56]
        ],
        melody: [76, null, 74, 72, 74, null, 76, 77, 76, null, 74, 72, 71, null, 68, null],
        padWarmth: 0.1
      },
      {
        name: 'II · Bougainvillea Arpeggio',
        chords: [
          [50, 57, 62, 65],
          [43, 50, 55, 59],
          [48, 55, 60, 64],
          [40, 47, 52, 56]
        ],
        melody: [77, 79, 81, null, 79, 77, 76, 74, 76, 77, 76, 74, 72, 71, 76, null],
        counterMelody: [65, null, null, 69, 67, null, null, 71, 67, null, null, 65, 64, null, null, null],
        tempoMultiplier: 0.94,
        padWarmth: 0.28
      },
      {
        name: 'III · Courtyard Twilight',
        chords: [
          [41, 48, 53, 57],
          [40, 47, 52, 56],
          [45, 52, 57, 60],
          [45, 52, 57, 64]
        ],
        melody: [72, null, 74, 76, 74, 72, 71, null, 69, null, 68, 69, 72, null, 69, null],
        tempoMultiplier: 1.05,
        padWarmth: 0.2
      }
    ]
  },
  'iberian-guitar': {
    tempoMs: 700,
    timbre: 'spanish-guitar',
    foley: 'wind',
    movements: [
      {
        name: 'I · Phrygian Dusk Arpeggio',
        chords: [
          [40, 47, 52, 55],
          [41, 48, 53, 57],
          [43, 50, 55, 59],
          [40, 47, 52, 56]
        ],
        melody: [76, null, 77, 76, 74, null, 72, 71, 72, null, 74, 72, 71, null, 68, null],
        padWarmth: 0.12
      },
      {
        name: 'II · Tagus Harbor Rasgueado',
        chords: [
          [45, 52, 57, 60],
          [43, 50, 55, 59],
          [41, 48, 53, 57],
          [40, 47, 52, 56]
        ],
        melody: [81, 80, 77, null, 79, 77, 76, 74, 76, 77, 76, 74, 72, 71, 76, null],
        counterMelody: [64, null, null, 69, 67, null, null, 71, 69, null, null, 65, 64, null, null, null],
        tempoMultiplier: 0.93,
        padWarmth: 0.3
      },
      {
        name: 'III · Andalusian Night Cadence',
        chords: [
          [41, 48, 53, 57],
          [40, 47, 52, 56],
          [45, 52, 57, 60],
          [40, 47, 52, 56]
        ],
        melody: [74, null, 72, 71, 69, null, 68, 69, 71, null, 72, 71, 69, null, 64, null],
        tempoMultiplier: 1.06,
        padWarmth: 0.22
      }
    ]
  },
  'raga-yaman-bansuri': {
    tempoMs: 840,
    timbre: 'bansuri',
    foley: 'wind',
    droneNote: 48,
    tablaPattern: 'tintal',
    movements: [
      {
        name: 'I · Alap · Moonlit Jharokha',
        chords: [
          [48, 55, 60, 64],
          [50, 55, 62, 66],
          [48, 55, 59, 64],
          [48, 55, 60, 67]
        ],
        melody: [71, 74, 78, null, 79, null, 78, 76, 74, null, 72, 71, 74, null, 72, null],
        padWarmth: 0.18
      },
      {
        name: 'II · Jor · Yamuna Ripples',
        chords: [
          [50, 55, 62, 66],
          [52, 59, 64, 67],
          [50, 57, 62, 66],
          [48, 55, 60, 67]
        ],
        melody: [76, 78, 79, 83, 84, null, 83, 81, 79, 78, 76, 74, 76, 78, 79, null],
        counterMelody: [64, null, null, 67, 66, null, null, 71, 69, null, null, 67, 64, null, null, null],
        tempoMultiplier: 0.92,
        padWarmth: 0.36
      },
      {
        name: 'III · Jhala Resolve · Rose Attar',
        chords: [
          [48, 55, 59, 64],
          [50, 55, 62, 66],
          [48, 55, 60, 64],
          [48, 55, 60, 67]
        ],
        melody: [79, null, 78, 76, 74, 72, 71, null, 72, 74, 72, 71, 69, 71, 72, null],
        tempoMultiplier: 1.04,
        padWarmth: 0.28
      }
    ]
  },
  'bombay-waltz': {
    tempoMs: 730,
    timbre: 'harmonium',
    foley: 'rain',
    droneNote: 45,
    tablaPattern: 'dadra',
    movements: [
      {
        name: 'I · Harmonium Drizzle',
        chords: [
          [45, 52, 57, 60],
          [50, 57, 60, 65],
          [40, 47, 52, 56],
          [45, 52, 57, 60]
        ],
        melody: [69, null, 72, 71, 69, null, 68, 69, 72, null, 76, 74, 72, null, 69, null],
        padWarmth: 0.22
      },
      {
        name: 'II · Monsoon Tabla Waltz',
        chords: [
          [48, 55, 60, 64],
          [43, 50, 55, 59],
          [41, 48, 53, 57],
          [40, 47, 52, 56]
        ],
        melody: [76, 77, 79, null, 77, 76, 74, null, 72, 74, 76, 74, 72, 71, 69, null],
        counterMelody: [64, null, null, 67, 67, null, null, 65, 64, null, null, 62, 60, null, null, null],
        tempoMultiplier: 0.94,
        padWarmth: 0.45
      },
      {
        name: 'III · Seafront Veranda Echo',
        chords: [
          [50, 57, 60, 65],
          [40, 47, 52, 56],
          [45, 52, 57, 60],
          [45, 52, 57, 64]
        ],
        melody: [72, null, 71, 69, 68, null, 69, 71, 72, null, 74, 72, 71, null, 69, null],
        tempoMultiplier: 1.05,
        padWarmth: 0.3
      }
    ]
  },
  'shimla-santoor': {
    tempoMs: 650,
    timbre: 'santoor',
    foley: 'wind',
    droneNote: 43,
    tablaPattern: 'pahadi',
    movements: [
      {
        name: 'I · Deodar Mist',
        chords: [
          [43, 50, 55, 59],
          [47, 50, 55, 62],
          [45, 52, 57, 62],
          [43, 50, 55, 64]
        ],
        melody: [74, 76, 79, 76, 74, 71, 69, 71, 74, 76, 79, 81, 79, 76, 74, null],
        padWarmth: 0.14
      },
      {
        name: 'II · Mountain Train Climb',
        chords: [
          [48, 55, 60, 64],
          [45, 52, 57, 62],
          [47, 54, 59, 62],
          [43, 50, 55, 62]
        ],
        melody: [79, 81, 83, 81, 79, 76, 74, 76, 79, 81, 83, 86, 83, 81, 79, null],
        counterMelody: [67, null, 71, null, 69, null, 67, null, 66, null, 69, null, 67, null, null, null],
        tempoMultiplier: 0.92,
        padWarmth: 0.38
      },
      {
        name: 'III · Valley Lights Below',
        chords: [
          [45, 52, 57, 62],
          [43, 50, 55, 59],
          [47, 50, 55, 62],
          [43, 50, 55, 59]
        ],
        melody: [76, 74, 71, 69, 67, 69, 71, 74, 76, 74, 71, 69, 67, null, 71, null],
        tempoMultiplier: 1.06,
        padWarmth: 0.24
      }
    ]
  },
  'punjab-sitar': {
    tempoMs: 690,
    timbre: 'sitar',
    foley: 'garden',
    droneNote: 45,
    tablaPattern: 'tintal',
    movements: [
      {
        name: 'I · Sarson Sunrise',
        chords: [
          [45, 52, 57, 61],
          [45, 52, 59, 64],
          [42, 49, 54, 61],
          [45, 52, 57, 64]
        ],
        melody: [73, null, 76, 78, 81, null, 78, 76, 73, 71, 69, null, 71, 73, 69, null],
        padWarmth: 0.16
      },
      {
        name: 'II · Courtyard Celebration',
        chords: [
          [50, 57, 62, 66],
          [45, 52, 57, 64],
          [47, 54, 59, 66],
          [45, 52, 57, 61]
        ],
        melody: [81, 83, 85, null, 83, 81, 78, 76, 78, 81, 83, 81, 78, 76, 73, null],
        counterMelody: [69, null, null, 73, 71, null, null, 73, 74, null, null, 73, 69, null, null, null],
        tempoMultiplier: 0.93,
        padWarmth: 0.4
      },
      {
        name: 'III · Open Sky Promise',
        chords: [
          [42, 49, 54, 61],
          [45, 52, 59, 64],
          [45, 52, 57, 61],
          [45, 52, 57, 64]
        ],
        melody: [76, null, 78, 76, 73, 71, 69, null, 71, 73, 76, 73, 71, null, 69, null],
        tempoMultiplier: 1.05,
        padWarmth: 0.25
      }
    ]
  },
  'eighties-soul-rhodes': {
    tempoMs: 820,
    timbre: 'rhodes',
    foley: 'wind',
    movements: [
      {
        name: 'I · Side A Intro Groove',
        chords: [
          [41, 48, 52, 57],
          [40, 47, 50, 55],
          [38, 45, 48, 53],
          [36, 43, 47, 52]
        ],
        melody: [69, null, 72, 71, 69, null, 67, 64, 65, null, 69, 67, 64, null, 62, null],
        padWarmth: 0.2
      },
      {
        name: 'II · Bridge · Brownstone Glow',
        chords: [
          [43, 50, 53, 58],
          [48, 55, 58, 64],
          [41, 48, 52, 57],
          [45, 52, 55, 60]
        ],
        melody: [74, null, 76, 77, 76, null, 74, 72, 76, null, 79, 77, 76, null, 72, null],
        counterMelody: [62, null, null, 67, 65, null, null, 69, 67, null, null, 64, 65, null, null, null],
        tempoMultiplier: 0.95,
        padWarmth: 0.5
      },
      {
        name: 'III · Slow Jam Fade',
        chords: [
          [38, 45, 48, 53],
          [43, 50, 53, 59],
          [36, 43, 47, 52],
          [41, 48, 52, 57]
        ],
        melody: [71, null, 72, 74, 72, null, 69, 67, 69, null, 72, 71, 69, null, 67, null],
        tempoMultiplier: 1.05,
        padWarmth: 0.35
      }
    ]
  },
  'chicago-jazz-ballad': {
    tempoMs: 880,
    timbre: 'muted-trumpet',
    foley: 'rain',
    movements: [
      {
        name: 'I · Late Train Rain',
        chords: [
          [46, 53, 57, 62],
          [43, 50, 53, 58],
          [48, 55, 58, 62],
          [41, 48, 52, 57]
        ],
        melody: [70, null, 74, 72, 70, null, 69, 65, 67, null, 70, 69, 65, null, 64, null],
        padWarmth: 0.22
      },
      {
        name: 'II · South Side Brass Echo',
        chords: [
          [51, 58, 62, 67],
          [48, 55, 58, 63],
          [43, 50, 53, 58],
          [41, 48, 53, 57]
        ],
        melody: [74, null, 77, 75, 74, null, 72, 70, 74, null, 75, 74, 72, null, 70, null],
        counterMelody: [62, null, null, 65, 63, null, null, 67, 65, null, null, 63, 62, null, null, null],
        tempoMultiplier: 0.94,
        padWarmth: 0.48
      },
      {
        name: 'III · Blue Parlor Turnaround',
        chords: [
          [48, 55, 58, 62],
          [41, 48, 51, 57],
          [46, 53, 57, 62],
          [46, 53, 57, 60]
        ],
        melody: [72, null, 70, 69, 67, null, 65, 67, 69, null, 72, 70, 69, null, 65, null],
        tempoMultiplier: 1.06,
        padWarmth: 0.3
      }
    ]
  },
  'solitude-strings': {
    tempoMs: 980,
    timbre: 'strings',
    foley: 'wind',
    movements: [
      {
        name: 'I · Quiet Vigil',
        chords: [
          [38, 45, 50, 53],
          [46, 53, 57, 62],
          [43, 50, 53, 58],
          [45, 50, 55, 57]
        ],
        melody: [69, null, 67, 65, 64, null, 62, null, 65, null, 69, 67, 65, null, 64, null],
        padWarmth: 0.28
      },
      {
        name: 'II · Unbroken Devotion',
        chords: [
          [46, 53, 57, 62],
          [48, 55, 60, 64],
          [45, 52, 57, 62],
          [41, 48, 53, 57]
        ],
        melody: [74, null, 72, 70, 69, null, 72, 74, 76, null, 74, 72, 70, null, 69, null],
        counterMelody: [62, null, null, 65, 64, null, null, 67, 65, null, null, 64, 62, null, null, null],
        tempoMultiplier: 0.94,
        padWarmth: 0.58
      },
      {
        name: 'III · First Light Resolve',
        chords: [
          [43, 50, 53, 58],
          [45, 52, 57, 61],
          [38, 45, 50, 57],
          [38, 45, 50, 54]
        ],
        melody: [67, null, 69, 70, 69, null, 67, 65, 64, null, 65, null, 66, null, 62, null],
        tempoMultiplier: 1.07,
        padWarmth: 0.42
      }
    ]
  },
  'harmonica-solitude': {
    tempoMs: 880,
    timbre: 'harmonica',
    foley: 'wind',
    movements: [
      {
        name: 'I · Iron Window Blues',
        chords: [
          [40, 47, 52, 55],
          [45, 52, 57, 60],
          [47, 54, 59, 63],
          [40, 47, 52, 55]
        ],
        melody: [71, null, 74, 72, 71, null, 67, 69, 71, null, 72, 71, 67, null, 64, null],
        padWarmth: 0.18
      },
      {
        name: 'II · Moonlight Across the Yard',
        chords: [
          [45, 52, 57, 60],
          [40, 47, 52, 55],
          [47, 54, 59, 63],
          [45, 52, 57, 60]
        ],
        melody: [76, null, 79, 77, 76, null, 74, 72, 74, null, 76, 74, 72, null, 71, null],
        counterMelody: [64, null, null, 67, 69, null, null, 67, 64, null, null, 62, 64, null, null, null],
        tempoMultiplier: 0.95,
        padWarmth: 0.4
      },
      {
        name: 'III · Blue Shoebox Promise',
        chords: [
          [47, 54, 59, 63],
          [45, 52, 57, 60],
          [40, 47, 52, 55],
          [40, 47, 52, 59]
        ],
        melody: [72, null, 71, 69, 67, null, 64, 67, 69, null, 71, 69, 67, null, 64, null],
        tempoMultiplier: 1.06,
        padWarmth: 0.28
      }
    ]
  },
  'dawn-choir-humming': {
    tempoMs: 990,
    timbre: 'choral-humming',
    foley: 'wind',
    movements: [
      {
        name: 'I · Quiet Choir Before Dawn',
        chords: [
          [41, 48, 53, 57],
          [46, 53, 58, 62],
          [45, 52, 57, 60],
          [43, 50, 55, 58]
        ],
        melody: [69, null, 70, 72, 69, null, 65, null, 67, null, 69, 67, 65, null, 64, null],
        padWarmth: 0.48
      },
      {
        name: 'II · Linen Keepsake Harmonies',
        chords: [
          [46, 53, 58, 62],
          [48, 55, 60, 64],
          [45, 52, 57, 60],
          [50, 57, 62, 65]
        ],
        melody: [74, null, 72, 70, 69, null, 72, 74, 72, null, 70, 69, 67, null, 69, null],
        counterMelody: [62, null, null, 65, 64, null, null, 67, 65, null, null, 64, 62, null, null, null],
        tempoMultiplier: 0.96,
        padWarmth: 0.65
      },
      {
        name: 'III · Blue Irises at Peace',
        chords: [
          [43, 50, 55, 58],
          [48, 55, 60, 64],
          [41, 48, 53, 57],
          [41, 48, 53, 60]
        ],
        melody: [70, null, 69, 67, 65, null, 64, 65, 67, null, 69, 67, 65, null, 65, null],
        tempoMultiplier: 1.07,
        padWarmth: 0.52
      }
    ]
  },
  'chapel-choir-humming': {
    tempoMs: 960,
    timbre: 'choral-humming',
    foley: 'hearth',
    movements: [
      {
        name: 'I · Stone Vault Vigil',
        chords: [
          [38, 45, 50, 53],
          [46, 53, 57, 62],
          [43, 50, 53, 58],
          [45, 50, 55, 57]
        ],
        melody: [69, null, 67, 65, 64, null, 62, null, 65, null, 69, 67, 65, null, 64, null],
        padWarmth: 0.52
      },
      {
        name: 'II · Cloister Voices Swell',
        chords: [
          [46, 53, 57, 62],
          [48, 55, 60, 64],
          [45, 52, 57, 62],
          [41, 48, 53, 57]
        ],
        melody: [74, null, 72, 70, 69, null, 72, 74, 76, null, 74, 72, 70, null, 69, null],
        counterMelody: [62, null, null, 65, 64, null, null, 67, 65, null, null, 64, 62, null, null, null],
        tempoMultiplier: 0.95,
        padWarmth: 0.7
      },
      {
        name: 'III · Prayer Book Amen',
        chords: [
          [43, 50, 53, 58],
          [45, 52, 57, 60],
          [38, 45, 50, 57],
          [38, 45, 50, 54]
        ],
        melody: [67, null, 69, 70, 69, null, 67, 65, 64, null, 65, null, 66, null, 62, null],
        tempoMultiplier: 1.07,
        padWarmth: 0.54
      }
    ]
  },
  'diplomatic-chamber': {
    tempoMs: 840,
    timbre: 'strings',
    foley: 'hearth',
    movements: [
      {
        name: 'I · Chandelier Salon',
        chords: [
          [40, 47, 52, 56],
          [49, 56, 61, 64],
          [45, 52, 57, 61],
          [47, 54, 59, 63]
        ],
        melody: [76, null, 75, 73, 71, null, 68, 69, 71, null, 73, 71, 68, null, 66, null],
        padWarmth: 0.25
      },
      {
        name: 'II · Winter Courtyard Waltz',
        chords: [
          [49, 56, 61, 68],
          [44, 51, 56, 63],
          [45, 52, 57, 64],
          [47, 54, 59, 66]
        ],
        melody: [80, null, 78, 76, 75, null, 76, 78, 80, null, 81, 80, 78, null, 75, null],
        counterMelody: [68, null, null, 71, 69, null, null, 73, 71, null, null, 69, 68, null, null, null],
        tempoMultiplier: 0.94,
        padWarmth: 0.54
      },
      {
        name: 'III · Sealed in Silk',
        chords: [
          [45, 52, 57, 61],
          [47, 54, 59, 63],
          [40, 47, 52, 59],
          [40, 47, 52, 56]
        ],
        melody: [73, null, 75, 76, 75, null, 73, 71, 68, null, 69, 68, 66, null, 64, null],
        tempoMultiplier: 1.05,
        padWarmth: 0.34
      }
    ]
  },
  'lusitanian-baroque': {
    tempoMs: 690,
    timbre: 'harpsichord',
    foley: 'wind',
    movements: [
      {
        name: 'I · Guardhouse Toccata',
        chords: [
          [50, 57, 62, 65],
          [46, 53, 58, 62],
          [43, 50, 55, 58],
          [45, 52, 57, 61]
        ],
        melody: [74, 77, 76, 74, 73, 74, 70, 69, 67, 70, 69, 67, 65, 64, 62, null],
        padWarmth: 0.1
      },
      {
        name: 'II · Royal Terrace Modulation',
        chords: [
          [41, 48, 53, 60],
          [48, 55, 60, 64],
          [46, 53, 58, 62],
          [45, 52, 57, 61]
        ],
        melody: [77, 81, 79, 77, 76, 77, 79, 76, 74, 77, 76, 74, 73, 74, 76, null],
        counterMelody: [65, null, 69, null, 67, null, 72, null, 70, null, 69, null, 67, null, null, null],
        tempoMultiplier: 0.94,
        padWarmth: 0.38
      },
      {
        name: 'III · Midnight Bell Cadence',
        chords: [
          [43, 50, 55, 58],
          [45, 52, 57, 61],
          [50, 57, 62, 65],
          [50, 57, 62, 66]
        ],
        melody: [74, 72, 70, 69, 67, 69, 70, 74, 73, 74, 70, 69, 67, 66, 62, null],
        tempoMultiplier: 1.05,
        padWarmth: 0.25
      }
    ]
  },
  'royal-trumpet': {
    tempoMs: 740,
    timbre: 'trumpet',
    foley: 'wind',
    movements: [
      {
        name: 'I · Watchhouse Brass Call',
        chords: [
          [50, 57, 62, 65],
          [46, 53, 58, 62],
          [43, 50, 55, 58],
          [45, 52, 57, 61]
        ],
        melody: [74, null, 77, 79, 81, null, 77, 74, 72, null, 74, 76, 74, null, 69, null],
        padWarmth: 0.28
      },
      {
        name: 'II · Tagus Royal Fanfare',
        chords: [
          [41, 48, 53, 60],
          [48, 55, 60, 64],
          [46, 53, 58, 62],
          [45, 52, 57, 61]
        ],
        melody: [81, null, 84, 86, 84, null, 81, 79, 77, null, 79, 81, 79, null, 76, null],
        counterMelody: [69, null, null, 72, 74, null, null, 72, 70, null, null, 72, 69, null, null, null],
        tempoMultiplier: 0.94,
        padWarmth: 0.52
      },
      {
        name: 'III · Midnight Guard Vigil',
        chords: [
          [43, 50, 55, 58],
          [45, 52, 57, 61],
          [50, 57, 62, 65],
          [50, 57, 62, 66]
        ],
        melody: [77, null, 76, 74, 72, null, 70, 69, 70, null, 72, 74, 72, null, 69, null],
        tempoMultiplier: 1.06,
        padWarmth: 0.36
      }
    ]
  },
  'aegean-bouzouki': {
    tempoMs: 720,
    timbre: 'guitar',
    foley: 'garden',
    movements: [
      {
        name: 'I · Aegean Shore Mode',
        chords: [
          [40, 47, 52, 56],
          [41, 48, 53, 57],
          [43, 50, 55, 59],
          [40, 47, 52, 56]
        ],
        melody: [76, null, 77, 80, 79, 77, 76, null, 74, 76, 77, 76, 74, 72, 71, null],
        padWarmth: 0.14
      },
      {
        name: 'II · Harbor Lantern Dance',
        chords: [
          [45, 52, 57, 60],
          [43, 50, 55, 59],
          [41, 48, 53, 57],
          [40, 47, 52, 56]
        ],
        melody: [81, 83, 84, null, 83, 81, 80, 77, 79, 80, 79, 77, 76, 74, 76, null],
        counterMelody: [69, null, null, 72, 71, null, null, 68, 69, null, null, 68, 64, null, null, null],
        tempoMultiplier: 0.93,
        padWarmth: 0.36
      },
      {
        name: 'III · Jasmine Night Calm',
        chords: [
          [41, 48, 53, 57],
          [40, 47, 52, 56],
          [45, 52, 57, 60],
          [40, 47, 52, 56]
        ],
        melody: [77, null, 76, 74, 72, null, 71, 72, 74, null, 76, 74, 72, null, 68, null],
        tempoMultiplier: 1.06,
        padWarmth: 0.25
      }
    ]
  },
  'gilded-waltz': {
    tempoMs: 760,
    timbre: 'classical-piano',
    foley: 'rain',
    movements: [
      {
        name: 'I · Fifth Avenue Sconce',
        chords: [
          [48, 55, 60, 64],
          [45, 52, 57, 60],
          [41, 48, 53, 57],
          [43, 50, 55, 59]
        ],
        melody: [76, null, 74, 72, 71, null, 69, 67, 69, null, 72, null, 71, 69, 67, null],
        padWarmth: 0.22
      },
      {
        name: 'II · Parlor Waltz Betrayal',
        chords: [
          [45, 52, 57, 64],
          [41, 48, 53, 60],
          [48, 55, 60, 64],
          [40, 47, 52, 56]
        ],
        melody: [79, null, 77, 76, 74, 76, 72, null, 74, null, 76, 77, 79, null, 76, null],
        counterMelody: [64, null, null, 67, 65, null, null, 69, 67, null, null, 64, 62, null, null, null],
        tempoMultiplier: 0.94,
        padWarmth: 0.52
      },
      {
        name: 'III · Telegraph Rain Farewell',
        chords: [
          [41, 48, 53, 57],
          [43, 50, 55, 59],
          [48, 55, 60, 64],
          [45, 52, 57, 60]
        ],
        melody: [72, null, 71, 69, 67, null, 65, 64, 67, null, 69, 67, 64, null, 60, null],
        tempoMultiplier: 1.06,
        padWarmth: 0.34
      }
    ]
  },
  'medieval-lute': {
    tempoMs: 740,
    timbre: 'guitar',
    foley: 'hearth',
    movements: [
      {
        name: 'I · Stone Keep Watchfire',
        chords: [
          [45, 52, 57, 60],
          [43, 50, 55, 59],
          [41, 48, 53, 57],
          [45, 52, 57, 60]
        ],
        melody: [69, null, 72, 74, 72, null, 71, 69, 67, null, 69, 71, 69, null, 64, null],
        padWarmth: 0.16
      },
      {
        name: 'II · Broken Oath Pavane',
        chords: [
          [48, 55, 60, 64],
          [43, 50, 55, 59],
          [45, 52, 57, 60],
          [40, 47, 52, 55]
        ],
        melody: [76, 74, 72, null, 74, 72, 71, 69, 72, 74, 76, 74, 72, 71, 69, null],
        counterMelody: [60, null, null, 64, 62, null, null, 67, 64, null, null, 62, 60, null, null, null],
        tempoMultiplier: 0.94,
        padWarmth: 0.42
      },
      {
        name: 'III · Ashes at Battlement Dawn',
        chords: [
          [41, 48, 53, 57],
          [43, 50, 55, 59],
          [45, 52, 57, 60],
          [45, 52, 57, 64]
        ],
        melody: [72, null, 71, 69, 67, null, 69, null, 71, null, 69, 67, 65, null, 64, null],
        tempoMultiplier: 1.07,
        padWarmth: 0.28
      }
    ]
  },
  'frontier-ballad': {
    tempoMs: 810,
    timbre: 'harmonica',
    foley: 'wind',
    movements: [
      {
        name: 'I · Red River Crossing',
        chords: [
          [43, 50, 55, 59],
          [48, 55, 60, 64],
          [45, 52, 57, 60],
          [43, 50, 55, 59]
        ],
        melody: [71, null, 74, 76, 74, null, 71, 67, 69, null, 71, 69, 67, null, 64, null],
        padWarmth: 0.18
      },
      {
        name: 'II · Prairie Wind & Saddlebag',
        chords: [
          [48, 55, 60, 64],
          [43, 50, 55, 62],
          [50, 57, 62, 66],
          [45, 52, 57, 60]
        ],
        melody: [76, null, 79, 78, 76, null, 74, 71, 74, null, 76, 74, 71, null, 69, null],
        counterMelody: [64, null, null, 67, 67, null, null, 66, 62, null, null, 64, 62, null, null, null],
        tempoMultiplier: 0.95,
        padWarmth: 0.44
      },
      {
        name: 'III · Lantern on the Porch',
        chords: [
          [45, 52, 57, 60],
          [50, 54, 57, 62],
          [43, 50, 55, 62],
          [43, 50, 55, 59]
        ],
        melody: [74, null, 72, 71, 69, null, 67, 69, 71, null, 74, 71, 69, null, 67, null],
        tempoMultiplier: 1.06,
        padWarmth: 0.3
      }
    ]
  },
  'highland-nordic-air': {
    tempoMs: 860,
    timbre: 'bansuri',
    foley: 'wind',
    droneNote: 45,
    movements: [
      {
        name: 'I · Moorland & Fjord Mist',
        chords: [
          [45, 52, 57, 62],
          [43, 50, 55, 59],
          [41, 48, 53, 57],
          [45, 52, 57, 60]
        ],
        melody: [72, null, 74, 76, 74, null, 72, 69, 71, null, 69, 67, 69, null, 64, null],
        padWarmth: 0.22
      },
      {
        name: 'II · Clans & Storm Crossing',
        chords: [
          [48, 55, 60, 64],
          [43, 50, 55, 62],
          [45, 52, 57, 64],
          [43, 50, 55, 59]
        ],
        melody: [76, 79, 81, null, 79, 76, 74, 72, 74, 76, 79, 76, 74, 72, 71, null],
        counterMelody: [64, null, null, 67, 67, null, null, 64, 62, null, null, 64, 62, null, null, null],
        tempoMultiplier: 0.93,
        padWarmth: 0.48
      },
      {
        name: 'III · Northern Dawn Vigil',
        chords: [
          [41, 48, 53, 60],
          [43, 50, 55, 59],
          [45, 52, 57, 60],
          [45, 52, 57, 64]
        ],
        melody: [74, null, 72, 71, 69, null, 67, 64, 67, null, 69, 71, 69, null, 64, null],
        tempoMultiplier: 1.07,
        padWarmth: 0.32
      }
    ]
  },
  'tudor-virginal': {
    tempoMs: 690,
    timbre: 'harpsichord',
    foley: 'hearth',
    movements: [
      {
        name: 'I · Whitehall Gallery',
        chords: [
          [45, 52, 57, 60],
          [50, 54, 57, 62],
          [43, 50, 55, 59],
          [40, 47, 52, 56]
        ],
        melody: [76, 74, 72, 71, 69, 71, 72, 74, 76, 77, 76, 74, 72, 71, 68, null],
        padWarmth: 0.12
      },
      {
        name: 'II · Privy Seal Intrigue',
        chords: [
          [48, 55, 60, 64],
          [43, 50, 55, 59],
          [41, 48, 53, 57],
          [40, 47, 52, 56]
        ],
        melody: [79, 77, 76, 74, 76, 79, 77, 76, 74, 72, 74, 76, 74, 72, 71, null],
        counterMelody: [64, null, 67, null, 67, null, 65, null, 64, null, 62, null, 64, null, null, null],
        tempoMultiplier: 0.94,
        padWarmth: 0.36
      },
      {
        name: 'III · Thames Midnight Cipher',
        chords: [
          [41, 48, 53, 57],
          [40, 47, 52, 56],
          [45, 52, 57, 60],
          [45, 52, 57, 64]
        ],
        melody: [72, 74, 76, 72, 71, 69, 68, null, 69, 71, 72, 71, 69, 68, 69, null],
        tempoMultiplier: 1.06,
        padWarmth: 0.24
      }
    ]
  }
};

function isIndianTimbre(timbre: InstrumentTimbre): boolean {
  return (
    timbre === 'sitar' ||
    timbre === 'bansuri' ||
    timbre === 'santoor' ||
    timbre === 'harmonium'
  );
}

function isPianoVariant(timbre: InstrumentTimbre): timbre is PianoVariant {
  return timbre === 'classical-piano' || timbre === 'fortepiano' || timbre === 'feltpiano';
}

function isPluckedVariant(timbre: InstrumentTimbre): timbre is PluckedVariant {
  return (
    timbre === 'spanish-guitar' ||
    timbre === 'guitar' ||
    timbre === 'harpsichord' ||
    timbre === 'santoor' ||
    timbre === 'sitar'
  );
}

class HistoricalAmbientEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private foleyGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private foleySource: AudioBufferSourceNode | null = null;
  private noiseBurstBuffer: AudioBuffer | null = null;
  private buffers = new RealisticInstrumentBuffers();
  private waves: InstrumentWaveBank | null = null;

  private droneOscs: OscillatorNode[] = [];
  private droneGain: GainNode | null = null;
  private tanpuraTimerId: number | null = null;
  private tanpuraStringStep = 0;

  private timerId: number | null = null;
  private crossfadeTimerId: number | null = null;

  private isPlaying = false;
  private volume = 0.45;
  private currentMood: MusicMood = 'regency-nocturne';
  private scoreVoice: ScoreVoiceOverride = 'auto';
  private stepIndex = 0;
  private cycleCount = 0;
  private movementIndex = 0;
  private autoTransitions = true;
  private isTransitioning = false;
  private typingProgress = 0;

  private listeners = new Set<(state: MusicTransitionState) => void>();

  public subscribe(listener: (state: MusicTransitionState) => void): () => void {
    this.listeners.add(listener);
    listener(this.getTransitionState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getTransitionState(): MusicTransitionState {
    const score = SCORES[this.currentMood];
    const mv = score.movements[this.movementIndex] ?? score.movements[0];
    return {
      movementIndex: this.movementIndex,
      movementLabel: mv.name,
      isTransitioning: this.isTransitioning,
      scoreVoice: this.scoreVoice
    };
  }

  public getScoreVoice(): ScoreVoiceOverride {
    return this.scoreVoice;
  }

  private getActiveTimbre(score: ScoreDefinition): InstrumentTimbre {
    return this.scoreVoice === 'auto' ? score.timbre : this.scoreVoice;
  }

  private getActiveDroneNote(score: ScoreDefinition): number | undefined {
    if (this.scoreVoice === 'auto') return score.droneNote;
    if (isIndianTimbre(this.scoreVoice)) {
      return score.droneNote ?? score.movements[0].chords[0][0];
    }
    return undefined;
  }

  private getActiveTablaPattern(score: ScoreDefinition): TablaPattern | undefined {
    if (this.scoreVoice === 'auto') return score.tablaPattern;
    if (this.scoreVoice === 'sitar' || this.scoreVoice === 'harmonium') return 'tintal';
    if (this.scoreVoice === 'santoor') return 'pahadi';
    return undefined;
  }

  private notifyListeners(): void {
    const snapshot = this.getTransitionState();
    this.listeners.forEach((cb) => cb(snapshot));
  }

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.waves = createInstrumentWaveBank(this.ctx);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.78;

      this.foleyGain = this.ctx.createGain();
      this.foleyGain.gain.value = 0.16;

      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = this.createHallImpulse(this.ctx, 2.8, 2.6);

      // Shared shaped noise buffer for breath air, bow rosin, and subtle acoustic transients
      const burstLen = Math.floor(this.ctx.sampleRate * 0.25);
      this.noiseBurstBuffer = this.ctx.createBuffer(1, burstLen, this.ctx.sampleRate);
      const bData = this.noiseBurstBuffer.getChannelData(0);
      let prev = 0;
      for (let i = 0; i < burstLen; i++) {
        const w = Math.random() * 2 - 1;
        prev = prev * 0.65 + w * 0.35;
        bData[i] = prev * 1.6;
      }

      const wetFilter = this.ctx.createBiquadFilter();
      wetFilter.type = 'lowpass';
      wetFilter.frequency.value = 2850;

      const wetGain = this.ctx.createGain();
      wetGain.gain.value = 0.42;

      const dryGain = this.ctx.createGain();
      dryGain.gain.value = 0.72;

      this.musicGain.connect(dryGain);
      this.musicGain.connect(this.reverbNode);
      this.reverbNode.connect(wetFilter);
      wetFilter.connect(wetGain);

      dryGain.connect(this.masterGain);
      wetGain.connect(this.masterGain);
      this.foleyGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private createHallImpulse(ctx: AudioContext, durationSec: number, decay: number): AudioBuffer {
    const sr = ctx.sampleRate;
    const length = Math.floor(sr * durationSec);
    const impulse = ctx.createBuffer(2, length, sr);

    // Warm wood-hall early reflection taps (distinct left/right timings)
    const earlyTaps = [
      { ms: 11, l: 0.34, r: 0.22 },
      { ms: 19, l: 0.21, r: 0.33 },
      { ms: 31, l: 0.24, r: 0.16 },
      { ms: 46, l: 0.15, r: 0.22 },
      { ms: 64, l: 0.12, r: 0.14 }
    ];

    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const tNorm = i / length;
        const env = Math.pow(1 - tNorm, decay);
        const white = Math.random() * 2 - 1;
        // Progressive high-frequency air/wood absorption across the tail (eliminates harsh static hiss)
        const smooth = 0.55 + 0.38 * tNorm;
        lp = lp * smooth + white * (1 - smooth);
        data[i] = lp * env * 0.48;
      }
      earlyTaps.forEach((tap) => {
        const idx = Math.floor((tap.ms / 1000) * sr);
        if (idx < length) {
          const amp = ch === 0 ? tap.l : tap.r;
          data[idx] += amp;
          if (idx + 2 < length) data[idx + 2] += amp * 0.45;
        }
      });
    }
    return impulse;
  }

  private connectWithPan(node: AudioNode, pan: number): void {
    if (!this.ctx || !this.musicGain) return;
    if (typeof this.ctx.createStereoPanner === 'function' && Math.abs(pan) > 0.01) {
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = Math.max(-0.85, Math.min(0.85, pan));
      node.connect(panner);
      panner.connect(this.musicGain);
    } else {
      node.connect(this.musicGain);
    }
  }

  private triggerPluckTransient(
    when: number,
    centerHz: number,
    durationSec: number,
    gainAmp: number,
    pan = 0
  ): void {
    if (!this.ctx || !this.musicGain || !this.noiseBurstBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBurstBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(centerHz, when);
    filter.Q.value = 1.9;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, when);
    env.gain.linearRampToValueAtTime(gainAmp, when + Math.min(0.012, durationSec * 0.3));
    env.gain.exponentialRampToValueAtTime(0.0001, when + durationSec);

    src.connect(filter);
    filter.connect(env);
    this.connectWithPan(env, pan);

    src.start(when);
    src.stop(when + durationSec + 0.02);
  }

  private startTanpuraDrone(baseMidi?: number): void {
    this.stopTanpuraDrone();
    if (!baseMidi || !this.ctx || !this.musicGain) return;

    const now = this.ctx.currentTime;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.016, now + 1.6);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 260;

    gain.connect(filter);
    filter.connect(this.musicGain);

    // Pure warm fundamental sine anchor (no raw buzzy sawtooth drone)
    [0, 12].forEach((semi) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = midiToFreq(baseMidi + semi);
      osc.connect(gain);
      osc.start(now);
      this.droneOscs.push(osc);
    });

    this.droneGain = gain;
    this.tanpuraStringStep = 0;

    // Classic 4-string acoustic Karplus-Strong tanpura pluck cycle: Pa (+7), Sa' (+12), Sa' (+12), Sa (0)
    const pluckCycle = [7, 12, 12, 0];
    const scheduleNextString = () => {
      if (!this.isPlaying || !this.ctx || !this.musicGain) return;
      const t = this.ctx.currentTime;
      const idx = this.tanpuraStringStep % pluckCycle.length;
      const interval = pluckCycle[idx];
      this.tanpuraStringStep += 1;

      const buf = this.buffers.getPluckedBuffer(this.ctx, 'sitar', baseMidi + interval, false);
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      // Subtle microtonal upper-Sa shimmer on the 3rd string
      if (idx === 2) {
        src.playbackRate.value = 1.0022;
      }

      const jawariWarmth = this.ctx.createBiquadFilter();
      jawariWarmth.type = 'lowpass';
      jawariWarmth.frequency.setValueAtTime(980, t);
      jawariWarmth.frequency.exponentialRampToValueAtTime(310, t + 2.3);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.042, t + 0.045);
      env.gain.exponentialRampToValueAtTime(0.0005, t + 2.5);

      src.connect(jawariWarmth);
      jawariWarmth.connect(env);
      this.connectWithPan(env, -0.14);

      src.start(t);
      src.stop(t + 2.55);

      this.tanpuraTimerId = window.setTimeout(scheduleNextString, 1180);
    };

    this.tanpuraTimerId = window.setTimeout(scheduleNextString, 350);
  }

  private stopTanpuraDrone(): void {
    if (this.tanpuraTimerId !== null) {
      window.clearTimeout(this.tanpuraTimerId);
      this.tanpuraTimerId = null;
    }
    this.droneOscs.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore already stopped
      }
    });
    this.droneOscs = [];
    if (this.droneGain) {
      this.droneGain.disconnect();
      this.droneGain = null;
    }
  }

  private triggerTablaStroke(
    stroke: 'dha' | 'dhin' | 'na' | 'tin',
    tonicMidi: number,
    gainScale = 1
  ): void {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const dayanHz = midiToFreq(tonicMidi + 24);

    // Left-hand Bayan bass drum with expressive downward/upward wrist glide
    if (stroke === 'dha' || stroke === 'dhin') {
      const bayan = this.ctx.createOscillator();
      const bayanSub = this.ctx.createOscillator();
      const bayanEnv = this.ctx.createGain();
      bayan.type = 'sine';
      bayanSub.type = 'triangle';
      bayan.frequency.setValueAtTime(128, now);
      bayan.frequency.exponentialRampToValueAtTime(78, now + 0.19);
      bayanSub.frequency.setValueAtTime(192, now);
      bayanSub.frequency.exponentialRampToValueAtTime(112, now + 0.14);

      const subG = this.ctx.createGain();
      subG.gain.value = 0.25;

      bayanEnv.gain.setValueAtTime(0.0001, now);
      bayanEnv.gain.linearRampToValueAtTime(0.062 * gainScale, now + 0.008);
      bayanEnv.gain.exponentialRampToValueAtTime(0.0005, now + 0.3);

      bayan.connect(bayanEnv);
      bayanSub.connect(subG);
      subG.connect(bayanEnv);
      this.connectWithPan(bayanEnv, -0.18);
      bayan.start(now);
      bayanSub.start(now);
      bayan.stop(now + 0.32);
      bayanSub.stop(now + 0.32);
    }

    // Right-hand Dayan treble membrane with natural syahi circular harmonic overtone
    const dayan = this.ctx.createOscillator();
    const dayanOver = this.ctx.createOscillator();
    const dayanEnv = this.ctx.createGain();

    dayan.type = 'sine';
    dayanOver.type = 'sine';
    const pitch = stroke === 'na' || stroke === 'dha' ? dayanHz : dayanHz * 0.996;
    dayan.frequency.setValueAtTime(pitch * 1.07, now);
    dayan.frequency.exponentialRampToValueAtTime(pitch, now + 0.022);
    dayanOver.frequency.setValueAtTime(pitch * 2.0, now);

    const overGain = this.ctx.createGain();
    overGain.gain.value = 0.22;

    dayanEnv.gain.setValueAtTime(0.0001, now);
    dayanEnv.gain.linearRampToValueAtTime(0.036 * gainScale, now + 0.0035);
    dayanEnv.gain.exponentialRampToValueAtTime(
      0.0004,
      now + (stroke === 'na' ? 0.15 : 0.24)
    );

    dayan.connect(dayanEnv);
    dayanOver.connect(overGain);
    overGain.connect(dayanEnv);
    this.connectWithPan(dayanEnv, 0.18);

    dayan.start(now);
    dayanOver.start(now);
    dayan.stop(now + 0.26);
    dayanOver.stop(now + 0.26);

    this.triggerPluckTransient(now, 2100, 0.012, 0.014 * gainScale, 0.18);
  }

  private startFoley(foleyType: ScoreDefinition['foley']): void {
    const ctx = this.ensureContext();
    this.stopFoley();
    if (!this.foleyGain) return;

    const sr = ctx.sampleRate;
    const bufferSize = sr * 6;
    const noiseBuffer = ctx.createBuffer(2, bufferSize, sr);

    for (let ch = 0; ch < 2; ch++) {
      const output = noiseBuffer.getChannelData(ch);
      let lastOut = 0;
      let emberOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.022 * white) / 1.022;
        const slowBreath = 0.72 + 0.28 * Math.sin((i / bufferSize) * Math.PI * 2);
        let sample = lastOut * 2.1 * slowBreath;
        if (foleyType === 'hearth' && Math.random() < 0.00045) {
          emberOut = (Math.random() * 2 - 1) * 0.35;
        }
        emberOut *= 0.992;
        if (foleyType === 'hearth') sample += emberOut;
        output[i] = sample;
      }
    }

    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    if (foleyType === 'rain') {
      filter.type = 'lowpass';
      filter.frequency.value = 1150;
      filter.Q.value = 0.5;
      this.foleyGain.gain.setTargetAtTime(0.11, ctx.currentTime, 0.5);
    } else if (foleyType === 'hearth') {
      filter.type = 'lowpass';
      filter.frequency.value = 460;
      this.foleyGain.gain.setTargetAtTime(0.14, ctx.currentTime, 0.5);
    } else if (foleyType === 'wind') {
      filter.type = 'lowpass';
      filter.frequency.value = 280;
      this.foleyGain.gain.setTargetAtTime(0.09, ctx.currentTime, 0.5);
    } else {
      filter.type = 'lowpass';
      filter.frequency.value = 520;
      this.foleyGain.gain.setTargetAtTime(0.08, ctx.currentTime, 0.5);
    }

    src.connect(filter);
    filter.connect(this.foleyGain);
    src.start();
    this.foleySource = src;
  }

  private stopFoley(): void {
    if (this.foleySource) {
      try {
        this.foleySource.stop();
        this.foleySource.disconnect();
      } catch {
        // Ignore already stopped source
      }
      this.foleySource = null;
    }
  }

  private triggerPadSwell(rootMidi: number, fifthMidi: number, durationSec: number, warmth: number): void {
    if (!this.ctx || !this.musicGain || !this.waves || warmth <= 0.05) return;
    const now = this.ctx.currentTime;

    [rootMidi, fifthMidi].forEach((midi, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc.setPeriodicWave(this.waves!.glottal);
      osc.frequency.setValueAtTime(midiToFreq(midi) * (idx === 1 ? 1.0022 : 0.998), now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, now);

      const peak = 0.026 * warmth;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peak, now + durationSec * 0.42);
      env.gain.exponentialRampToValueAtTime(0.0006, now + durationSec);

      osc.connect(filter);
      filter.connect(env);
      this.connectWithPan(env, idx === 0 ? -0.28 : 0.28);

      osc.start(now);
      osc.stop(now + durationSec + 0.05);
    });
  }

  private triggerFormantVoices(opts: {
    now: number;
    freq: number;
    durationSec: number;
    gainLevel: number;
    wave: PeriodicWave;
    detuneRatios: number[];
    pans: number[];
    bodyLowpassStartHz: number;
    bodyLowpassPeakHz?: number;
    bodyLowpassEndHz?: number;
    bodyQ?: number;
    formants: { freqHz: number; q: number; gain: number }[];
    attackSec: number;
    pitchBendRatio?: number;
    pitchBendSec?: number;
    vibratoHz?: number;
    vibratoDepth?: number;
    vibratoDelaySec?: number;
    breathHz?: number;
    breathGain?: number;
  }): void {
    if (!this.ctx || !this.musicGain) return;
    const ctx = this.ctx;
    const { now, freq, durationSec, gainLevel } = opts;

    const sumGain = ctx.createGain();
    sumGain.gain.value = 1 / opts.detuneRatios.length;

    // Warm main lowpass body path
    const bodyFilter = ctx.createBiquadFilter();
    bodyFilter.type = 'lowpass';
    bodyFilter.Q.value = opts.bodyQ ?? 0.9;
    bodyFilter.frequency.setValueAtTime(opts.bodyLowpassStartHz, now);
    if (opts.bodyLowpassPeakHz) {
      bodyFilter.frequency.exponentialRampToValueAtTime(opts.bodyLowpassPeakHz, now + Math.min(0.08, durationSec * 0.25));
    }
    if (opts.bodyLowpassEndHz) {
      bodyFilter.frequency.exponentialRampToValueAtTime(opts.bodyLowpassEndHz, now + durationSec * 0.9);
    }

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainLevel, now + opts.attackSec);
    env.gain.exponentialRampToValueAtTime(0.0006, now + durationSec);

    sumGain.connect(bodyFilter);
    bodyFilter.connect(env);

    // Parallel acoustic formant resonators (vocal chest/nasal, brass bell, wood box, harmon mute)
    opts.formants.forEach((fm) => {
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(fm.freqHz, now);
      bp.Q.value = fm.q;

      const fg = ctx.createGain();
      fg.gain.value = fm.gain;
      sumGain.connect(bp);
      bp.connect(fg);
      fg.connect(env);
    });

    const centerPan = opts.pans.length === 1 ? opts.pans[0] : 0;
    this.connectWithPan(env, centerPan);

    opts.detuneRatios.forEach((ratio, idx) => {
      const osc = ctx.createOscillator();
      osc.setPeriodicWave(opts.wave);
      const targetHz = freq * ratio;

      if (opts.pitchBendRatio && opts.pitchBendSec) {
        osc.frequency.setValueAtTime(targetHz * opts.pitchBendRatio, now);
        osc.frequency.exponentialRampToValueAtTime(targetHz, now + opts.pitchBendSec);
      } else {
        osc.frequency.setValueAtTime(targetHz, now);
      }

      if (opts.vibratoHz && opts.vibratoDepth && durationSec >= 0.65) {
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        // Slight phase/rate variance per ensemble voice so choir/strings sound genuinely human
        lfo.frequency.value = opts.vibratoHz + (idx - 1) * 0.19;
        lfoGain.gain.value = targetHz * opts.vibratoDepth;
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lfo.start(now + (opts.vibratoDelaySec ?? 0.2));
        lfo.stop(now + durationSec + 0.06);
      }

      if (opts.pans.length > 1 && typeof ctx.createStereoPanner === 'function') {
        const panner = ctx.createStereoPanner();
        panner.pan.value = opts.pans[idx] ?? 0;
        osc.connect(panner);
        panner.connect(sumGain);
      } else {
        osc.connect(sumGain);
      }

      osc.start(now);
      osc.stop(now + durationSec + 0.06);
    });

    if (opts.breathHz && opts.breathGain) {
      this.triggerPluckTransient(
        now,
        opts.breathHz,
        Math.min(0.09, opts.attackSec + 0.03),
        gainLevel * opts.breathGain,
        centerPan
      );
    }
  }

  private triggerNote(
    midi: number,
    durationSec: number,
    gainLevel: number,
    timbre: InstrumentTimbre,
    isMelody = false,
    whenOffsetSec = 0
  ): void {
    if (!this.ctx || !this.musicGain || !this.waves) return;
    const now = this.ctx.currentTime + Math.max(0, whenOffsetSec);
    const freq = midiToFreq(midi);

    // 1) Physical stretched-inharmonic acoustic piano buffers (Classical Grand, Fortepiano, Felt Piano)
    if (isPianoVariant(timbre)) {
      const buf = this.buffers.getPianoBuffer(this.ctx, timbre, midi, isMelody);
      const src = this.ctx.createBufferSource();
      src.buffer = buf;

      const warmthFilter = this.ctx.createBiquadFilter();
      warmthFilter.type = 'lowpass';
      warmthFilter.frequency.setValueAtTime(
        timbre === 'feltpiano' ? (isMelody ? 1750 : 1250) : isMelody ? 4600 : 2850,
        now
      );

      const env = this.ctx.createGain();
      const peakGain = gainLevel * (isMelody ? 2.15 : 1.75);
      const holdUntil = Math.max(now + 0.02, now + Math.min(durationSec, buf.duration - 0.28));
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peakGain, now + 0.005);
      env.gain.setValueAtTime(peakGain, holdUntil);
      env.gain.exponentialRampToValueAtTime(0.0006, holdUntil + 0.24);

      // Authentic keyboard left-to-right stereo placement
      const pan = Math.max(-0.36, Math.min(0.36, (midi - 60) * 0.014));
      src.connect(warmthFilter);
      warmthFilter.connect(env);
      this.connectWithPan(env, pan);

      src.start(now);
      src.stop(holdUntil + 0.28);
      return;
    }

    // 2) Karplus-Strong physical plucked/hammered string buffers (Spanish Guitar, Guitar/Lute, Harpsichord, Santoor, Sitar)
    if (isPluckedVariant(timbre)) {
      const buf = this.buffers.getPluckedBuffer(this.ctx, timbre, midi, isMelody);
      const src = this.ctx.createBufferSource();
      src.buffer = buf;

      // Sitar expressive meend upward glide on melody notes
      if (timbre === 'sitar' && isMelody) {
        src.playbackRate.setValueAtTime(0.945, now);
        src.playbackRate.exponentialRampToValueAtTime(1.0, now + 0.09);
      } else if (timbre === 'spanish-guitar' && isMelody && durationSec >= 0.85) {
        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        lfo.frequency.value = 5.2;
        lfoGain.gain.value = 0.0032;
        lfo.connect(lfoGain);
        lfoGain.connect(src.playbackRate);
        lfo.start(now + 0.18);
        lfo.stop(now + durationSec + 0.05);
      }

      const env = this.ctx.createGain();
      const peakGain =
        gainLevel *
        (timbre === 'spanish-guitar'
          ? isMelody
            ? 2.25
            : 1.85
          : timbre === 'sitar'
            ? 2.1
            : timbre === 'santoor'
              ? 1.95
              : 1.9);
      const holdUntil = Math.max(now + 0.02, now + Math.min(durationSec * 1.15, buf.duration - 0.26));
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peakGain, now + 0.004);
      env.gain.setValueAtTime(peakGain, holdUntil);
      env.gain.exponentialRampToValueAtTime(0.0006, holdUntil + 0.22);

      const pan =
        timbre === 'spanish-guitar'
          ? isMelody
            ? 0.08
            : -0.08
          : timbre === 'santoor'
            ? isMelody
              ? 0.14
              : -0.14
            : timbre === 'sitar'
              ? 0.1
              : 0;

      src.connect(env);
      this.connectWithPan(env, pan);
      src.start(now);
      src.stop(holdUntil + 0.26);
      return;
    }

    // 3) Parallel-formant custom-PeriodicWave acoustic voices
    if (timbre === 'choral-humming') {
      this.triggerFormantVoices({
        now,
        freq,
        durationSec,
        gainLevel: gainLevel * (isMelody ? 1.45 : 1.15),
        wave: this.waves.glottal,
        detuneRatios: [0.9968, 1.0, 1.0034],
        pans: isMelody ? [-0.14, 0, 0.14] : [-0.42, 0.04, 0.42],
        bodyLowpassStartHz: isMelody ? 590 : 440,
        bodyQ: 1.1,
        formants: [
          { freqHz: 290, q: 2.2, gain: 0.46 },
          { freqHz: 920, q: 3.1, gain: 0.22 }
        ],
        attackSec: isMelody ? Math.min(0.24, durationSec * 0.3) : Math.min(0.42, durationSec * 0.38),
        vibratoHz: 4.5,
        vibratoDepth: 0.0036,
        vibratoDelaySec: 0.24,
        breathHz: isMelody ? 760 : undefined,
        breathGain: isMelody ? 0.045 : undefined
      });
      return;
    }

    if (timbre === 'trumpet') {
      this.triggerFormantVoices({
        now,
        freq,
        durationSec,
        gainLevel: gainLevel * (isMelody ? 1.05 : 0.72),
        wave: this.waves.brass,
        detuneRatios: [1.0, 1.0022],
        pans: [0.06],
        bodyLowpassStartHz: 380,
        bodyLowpassPeakHz: isMelody ? 2150 : 1550,
        bodyLowpassEndHz: 1320,
        bodyQ: 1.5,
        formants: [
          { freqHz: 650, q: 2.4, gain: 0.35 },
          { freqHz: 1320, q: 2.8, gain: 0.32 }
        ],
        attackSec: 0.045,
        pitchBendRatio: 0.968,
        pitchBendSec: 0.036,
        vibratoHz: 5.2,
        vibratoDepth: 0.0038,
        vibratoDelaySec: 0.2,
        breathHz: 1750,
        breathGain: 0.11
      });
      return;
    }

    if (timbre === 'muted-trumpet') {
      this.triggerFormantVoices({
        now,
        freq,
        durationSec,
        gainLevel: gainLevel * (isMelody ? 1.12 : 0.78),
        wave: this.waves.brass,
        detuneRatios: [1.0, 1.0018],
        pans: [-0.08],
        bodyLowpassStartHz: 420,
        bodyLowpassPeakHz: 1620,
        bodyLowpassEndHz: 940,
        bodyQ: 1.8,
        formants: [
          { freqHz: 940, q: 3.4, gain: 0.48 },
          { freqHz: 1940, q: 3.8, gain: 0.34 }
        ],
        attackSec: 0.052,
        pitchBendRatio: 0.955,
        pitchBendSec: 0.054,
        vibratoHz: 4.8,
        vibratoDepth: 0.0044,
        vibratoDelaySec: 0.22,
        breathHz: 1500,
        breathGain: 0.1
      });
      return;
    }

    if (timbre === 'harmonica') {
      this.triggerFormantVoices({
        now,
        freq,
        durationSec,
        gainLevel: gainLevel * (isMelody ? 1.05 : 0.72),
        wave: this.waves.reed,
        detuneRatios: [0.9988, 1.0022],
        pans: [0.05],
        bodyLowpassStartHz: 560,
        bodyLowpassPeakHz: isMelody ? 1850 : 1280,
        bodyLowpassEndHz: 1050,
        bodyQ: 1.6,
        formants: [
          { freqHz: 840, q: 2.8, gain: 0.44 },
          { freqHz: 1720, q: 3.0, gain: 0.28 }
        ],
        attackSec: 0.05,
        pitchBendRatio: isMelody ? 0.942 : 1,
        pitchBendSec: isMelody ? 0.075 : undefined,
        vibratoHz: 5.5,
        vibratoDepth: 0.0045,
        vibratoDelaySec: 0.18,
        breathHz: 1350,
        breathGain: 0.12
      });
      return;
    }

    if (timbre === 'bansuri') {
      this.triggerFormantVoices({
        now,
        freq,
        durationSec,
        gainLevel: gainLevel * (isMelody ? 1.38 : 0.88),
        wave: this.waves.bamboo,
        detuneRatios: isMelody ? [1.0] : [0.9985, 1.0018],
        pans: [isMelody ? 0.04 : -0.12],
        bodyLowpassStartHz: isMelody ? 1450 : 950,
        bodyQ: 0.85,
        formants: [{ freqHz: Math.min(2600, freq * 1.98), q: 2.6, gain: 0.22 }],
        attackSec: isMelody ? 0.15 : 0.08,
        pitchBendRatio: isMelody ? 0.946 : 1,
        pitchBendSec: isMelody ? 0.095 : undefined,
        vibratoHz: 5.0,
        vibratoDepth: 0.005,
        vibratoDelaySec: 0.2,
        breathHz: isMelody ? Math.min(2400, freq * 2.1) : undefined,
        breathGain: isMelody ? 0.13 : undefined
      });
      return;
    }

    if (timbre === 'harmonium') {
      this.triggerFormantVoices({
        now,
        freq,
        durationSec,
        gainLevel: gainLevel * (isMelody ? 1.05 : 0.8),
        wave: this.waves.reed,
        detuneRatios: [0.9974, 1.0031],
        pans: [-0.15, 0.15],
        bodyLowpassStartHz: isMelody ? 1180 : 820,
        bodyQ: 1.0,
        formants: [
          { freqHz: 360, q: 2.1, gain: 0.36 },
          { freqHz: 940, q: 2.4, gain: 0.26 }
        ],
        attackSec: 0.085,
        breathHz: 900,
        breathGain: 0.05
      });
      return;
    }

    if (timbre === 'strings') {
      this.triggerFormantVoices({
        now,
        freq,
        durationSec,
        gainLevel: gainLevel * (isMelody ? 1.15 : 0.88),
        wave: this.waves.bowed,
        detuneRatios: [0.9964, 1.0, 1.0038],
        pans: [-0.36, 0, 0.36],
        bodyLowpassStartHz: isMelody ? 1350 : 920,
        bodyQ: 0.95,
        formants: [
          { freqHz: 245, q: 2.2, gain: 0.38 },
          { freqHz: 510, q: 2.6, gain: 0.28 },
          { freqHz: 1850, q: 2.2, gain: 0.12 }
        ],
        attackSec: Math.min(0.42, durationSec * 0.38),
        vibratoHz: 5.1,
        vibratoDepth: 0.004,
        vibratoDelaySec: 0.26,
        breathHz: isMelody ? 1900 : undefined,
        breathGain: isMelody ? 0.035 : undefined
      });
      return;
    }

    // 4) Warm Rhodes electric piano (tine fundamental + bell chime transient + soft keybed thud)
    const osc = this.ctx.createOscillator();
    const chime = this.ctx.createOscillator();
    const chimeEnv = this.ctx.createGain();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    chime.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    chime.frequency.setValueAtTime(freq * 4, now);

    chimeEnv.gain.setValueAtTime(0.0001, now);
    chimeEnv.gain.linearRampToValueAtTime(gainLevel * 0.18, now + 0.006);
    chimeEnv.gain.exponentialRampToValueAtTime(0.0002, now + 0.22);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainLevel * 1.12, now + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0008, now + durationSec);

    osc.connect(env);
    chime.connect(chimeEnv);
    chimeEnv.connect(env);
    this.connectWithPan(env, Math.max(-0.28, Math.min(0.28, (midi - 60) * 0.012)));

    this.triggerPluckTransient(now, 480, 0.014, gainLevel * 0.12);

    osc.start(now);
    chime.start(now);
    osc.stop(now + durationSec + 0.05);
    chime.stop(now + 0.25);
  }

  private getEffectiveStepMs(score: ScoreDefinition, mv: ScoreMovement): number {
    return Math.round(score.tempoMs * (mv.tempoMultiplier ?? 1));
  }

  private rescheduleLoop(): void {
    if (!this.isPlaying) return;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    const score = SCORES[this.currentMood];
    const mv = score.movements[this.movementIndex] ?? score.movements[0];
    const baseMs = this.getEffectiveStepMs(score, mv);
    // Subtle rubato breathing (+/- 18ms) so phrases feel alive
    const rubato = Math.round(Math.sin(this.stepIndex * 0.7) * 18);
    this.timerId = window.setTimeout(() => {
      this.scheduleTick();
      this.rescheduleLoop();
    }, baseMs + rubato);
  }

  private transitionToMovement(nextIdx: number, manual = false): void {
    const clamped = ((nextIdx % 3) + 3) % 3;
    if (clamped === this.movementIndex && !manual) return;

    const prevIndex = this.movementIndex;
    this.movementIndex = clamped;
    this.isTransitioning = true;
    this.notifyListeners();

    if (this.ctx && this.musicGain && this.isPlaying && prevIndex !== clamped) {
      const now = this.ctx.currentTime;
      // Gentle expressive breath dip & swell between movements
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.setValueAtTime(this.musicGain.gain.value, now);
      this.musicGain.gain.linearRampToValueAtTime(0.46, now + 0.45);
      this.musicGain.gain.linearRampToValueAtTime(0.72, now + 1.35);
    }

    window.setTimeout(() => {
      this.isTransitioning = false;
      this.notifyListeners();
    }, 1100);
  }

  private scheduleTick = (): void => {
    if (!this.isPlaying) return;
    const score = SCORES[this.currentMood];
    const mv = score.movements[this.movementIndex] ?? score.movements[0];
    const stepMs = this.getEffectiveStepMs(score, mv);
    const activeTimbre = this.getActiveTimbre(score);
    const activeDrone = this.getActiveDroneNote(score);
    const activeTabla = this.getActiveTablaPattern(score);

    const barIndex = Math.floor(this.stepIndex / 4) % mv.chords.length;
    const beatInBar = this.stepIndex % 4;
    const chord = mv.chords[barIndex];

    // Solo wind/brass/reed instruments ride cleanly over piano/Rhodes/guitar chords
    const chordTimbre: InstrumentTimbre =
      activeTimbre === 'trumpet'
        ? 'classical-piano'
        : activeTimbre === 'muted-trumpet'
          ? 'rhodes'
          : activeTimbre === 'harmonica'
            ? 'guitar'
            : activeTimbre;

    if (activeTimbre === 'spanish-guitar') {
      // Authentic classical Spanish guitar fingerpicking roll (thumb bass + p-i-m-a treble spread)
      if (beatInBar === 0) {
        this.triggerNote(chord[0] - 12, (stepMs / 1000) * 3.8, 0.088, 'spanish-guitar', false, 0);
        chord.slice(1).forEach((note, idx) => {
          this.triggerNote(
            note,
            (stepMs / 1000) * 2.4,
            0.056,
            'spanish-guitar',
            false,
            0.045 + idx * 0.042
          );
        });
      } else if (beatInBar === 2) {
        const arpOrder = [chord[1] ?? chord[0], chord[2] ?? chord[0], chord[3] ?? chord[1]];
        arpOrder.forEach((note, idx) => {
          this.triggerNote(
            note,
            (stepMs / 1000) * 2.0,
            0.048,
            'spanish-guitar',
            false,
            idx * 0.038
          );
        });
      } else {
        const chordNote = chord[(beatInBar + 1) % chord.length];
        this.triggerNote(chordNote, (stepMs / 1000) * 1.9, 0.052, 'spanish-guitar', false, 0.015);
      }
    } else if (activeTimbre === 'choral-humming') {
      // Sustained SATB choral humming voices breathing smoothly across the bar
      if (beatInBar === 0) {
        this.triggerNote(chord[0] - 12, (stepMs / 1000) * 4.2, 0.072, 'choral-humming', false, 0);
        this.triggerNote(chord[1] ?? chord[0] + 7, (stepMs / 1000) * 3.8, 0.052, 'choral-humming', false, 0.04);
        this.triggerNote(chord[2] ?? chord[0] + 12, (stepMs / 1000) * 3.6, 0.046, 'choral-humming', false, 0.08);
        if (mv.padWarmth && mv.padWarmth > 0.05) {
          this.triggerPadSwell(
            chord[0],
            chord[1] ?? chord[0] + 7,
            (stepMs / 1000) * 4.4,
            mv.padWarmth
          );
        }
      } else if (beatInBar === 2) {
        this.triggerNote(chord[3] ?? chord[1], (stepMs / 1000) * 2.4, 0.048, 'choral-humming', false, 0.03);
      }
    } else if (activeTimbre === 'classical-piano') {
      // Expressive left-hand Romantic piano arpeggio with sustained damper bloom
      const bassRoot = chord[0] - 12;
      if (beatInBar === 0) {
        this.triggerNote(bassRoot, (stepMs / 1000) * 4.1, 0.086, 'classical-piano', false, 0);
        this.triggerNote(chord[1] ?? chord[0], (stepMs / 1000) * 2.8, 0.056, 'classical-piano', false, 0.055);
      } else {
        const arpNote = chord[beatInBar % chord.length];
        this.triggerNote(arpNote, (stepMs / 1000) * 2.5, 0.06, 'classical-piano', false);
      }
      if (beatInBar === 0 && mv.padWarmth && mv.padWarmth > 0.05) {
        this.triggerPadSwell(
          chord[0],
          chord[1] ?? chord[0] + 7,
          (stepMs / 1000) * 4.2,
          mv.padWarmth
        );
      }
    } else {
      const chordNote = chord[beatInBar % chord.length];
      this.triggerNote(chordNote, (stepMs / 1000) * 2.45, 0.072, chordTimbre, false);

      if (beatInBar === 0) {
        this.triggerNote(chord[0] - 12, (stepMs / 1000) * 3.9, 0.08, chordTimbre, false);
        if (mv.padWarmth && mv.padWarmth > 0.05) {
          this.triggerPadSwell(
            chord[0],
            chord[1] ?? chord[0] + 7,
            (stepMs / 1000) * 4.2,
            mv.padWarmth
          );
        }
      }
    }

    // Soft rhythmic Tabla accompaniment on Indian scores (or when Indian voice selected)
    if (activeTabla && activeDrone !== undefined) {
      const shouldPlayTabla = this.movementIndex > 0 || activeTimbre === 'sitar' || activeTimbre === 'harmonium';
      if (shouldPlayTabla) {
        const gainScale = this.movementIndex === 0 ? 0.65 : this.movementIndex === 1 ? 0.95 : 0.8;
        if (activeTabla === 'dadra') {
          const cycle: ('dha' | 'dhin' | 'na' | 'tin')[] = ['dha', 'dhin', 'na', 'tin'];
          this.triggerTablaStroke(cycle[beatInBar], activeDrone, gainScale);
        } else if (activeTabla === 'pahadi') {
          if (beatInBar === 0) this.triggerTablaStroke('dha', activeDrone, gainScale);
          else if (beatInBar === 2) this.triggerTablaStroke('na', activeDrone, gainScale * 0.85);
          else if (beatInBar === 3) this.triggerTablaStroke('tin', activeDrone, gainScale * 0.7);
        } else {
          const cycle: ('dha' | 'dhin' | 'na' | 'tin')[] = ['dha', 'dhin', 'dhin', 'na'];
          if (beatInBar !== 1 || this.movementIndex === 1) {
            this.triggerTablaStroke(cycle[beatInBar], activeDrone, gainScale);
          }
        }
      }
    }

    const melodyNote = mv.melody[this.stepIndex % mv.melody.length];
    if (melodyNote !== null) {
      // Gentle phrase shaping across 16 steps
      const dynamicLift = 0.88 + 0.22 * Math.sin((this.stepIndex / 16) * Math.PI);
      const dur = (stepMs / 1000) * 2.2;
      this.triggerNote(melodyNote, dur, 0.095 * dynamicLift, activeTimbre, true);

      // Subtle ornaments per instrument family
      if (activeTimbre === 'spanish-guitar' && this.movementIndex === 1 && beatInBar === 0) {
        this.triggerNote(melodyNote + 2, 0.22, 0.042, 'spanish-guitar', true, 0.14);
      } else if (activeTimbre === 'santoor' && beatInBar % 2 === 0) {
        this.triggerNote(melodyNote + 12, 0.38, 0.032, 'santoor', false, 0.09);
      } else if (activeTimbre === 'classical-piano' && this.movementIndex === 1 && beatInBar === 0) {
        this.triggerNote(melodyNote + 12, dur * 0.8, 0.036, 'classical-piano', true, 0.03);
      } else if (activeTimbre === 'trumpet' && this.movementIndex === 1 && beatInBar === 0) {
        // Heraldic second-trumpet fifth harmony slightly behind the downbeat call
        this.triggerNote(melodyNote - 5, 0.28, 0.042, 'trumpet', true, 0.085);
      } else if (activeTimbre === 'harmonica' && this.movementIndex === 1 && beatInBar === 0) {
        // Warm harmonica double-stop third touch on phrase peaks
        this.triggerNote(melodyNote - 4, dur * 0.7, 0.036, 'harmonica', false, 0.04);
      }
    }

    if (mv.counterMelody) {
      const counterNote = mv.counterMelody[this.stepIndex % mv.counterMelody.length];
      if (counterNote !== null) {
        const counterTimbre =
          activeTimbre === 'muted-trumpet' || activeTimbre === 'harmonica'
            ? chordTimbre
            : activeTimbre;
        this.triggerNote(counterNote, (stepMs / 1000) * 2.5, 0.048, counterTimbre, false);
      }
    }

    this.stepIndex = (this.stepIndex + 1) % 16;

    // Auto-transition naturally at the end of every 2 phrases (or along letter progress)
    if (this.stepIndex === 0) {
      this.cycleCount += 1;
      if (this.autoTransitions && this.cycleCount % 2 === 0) {
        let nextMv = (this.movementIndex + 1) % 3;
        if (this.typingProgress >= 75) {
          nextMv = 2;
        } else if (this.typingProgress >= 32 && this.movementIndex === 0) {
          nextMv = 1;
        }
        this.transitionToMovement(nextMv);
      }
    }
  };

  public start(mood: MusicMood): void {
    this.currentMood = mood;
    const ctx = this.ensureContext();
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(this.volume, ctx.currentTime, 0.3);
    }
    if (this.musicGain) {
      this.musicGain.gain.setValueAtTime(0.01, ctx.currentTime);
      this.musicGain.gain.linearRampToValueAtTime(0.72, ctx.currentTime + 0.9);
    }

    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }

    this.isPlaying = true;
    this.stepIndex = 0;
    this.cycleCount = 0;
    this.movementIndex = 0;
    this.isTransitioning = false;

    const score = SCORES[mood];
    this.startFoley(score.foley);
    this.startTanpuraDrone(this.getActiveDroneNote(score));
    this.notifyListeners();
    this.scheduleTick();
    this.rescheduleLoop();
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.crossfadeTimerId !== null) {
      window.clearTimeout(this.crossfadeTimerId);
      this.crossfadeTimerId = null;
    }
    this.stopFoley();
    this.stopTanpuraDrone();
    this.isTransitioning = false;
    this.notifyListeners();
  }

  public setScoreVoice(voice: ScoreVoiceOverride): void {
    if (voice === this.scoreVoice) return;
    this.scoreVoice = voice;
    if (this.isPlaying) {
      const score = SCORES[this.currentMood];
      this.startTanpuraDrone(this.getActiveDroneNote(score));
      this.scheduleTick();
      this.rescheduleLoop();
    }
    this.notifyListeners();
  }

  public setMood(mood: MusicMood): void {
    if (mood === this.currentMood) return;
    if (!this.isPlaying || !this.ctx || !this.musicGain || !this.foleyGain) {
      this.currentMood = mood;
      this.movementIndex = 0;
      this.notifyListeners();
      return;
    }

    // Smooth crossfade out -> switch score -> swell back in
    if (this.crossfadeTimerId !== null) {
      window.clearTimeout(this.crossfadeTimerId);
    }

    const now = this.ctx.currentTime;
    this.isTransitioning = true;
    this.notifyListeners();

    this.musicGain.gain.cancelScheduledValues(now);
    this.musicGain.gain.setValueAtTime(this.musicGain.gain.value, now);
    this.musicGain.gain.linearRampToValueAtTime(0.02, now + 0.65);

    this.foleyGain.gain.cancelScheduledValues(now);
    this.foleyGain.gain.setValueAtTime(this.foleyGain.gain.value, now);
    this.foleyGain.gain.linearRampToValueAtTime(0.01, now + 0.65);

    this.crossfadeTimerId = window.setTimeout(() => {
      if (!this.isPlaying) return;
      this.currentMood = mood;
      this.movementIndex = 0;
      this.stepIndex = 0;
      this.cycleCount = 0;

      const score = SCORES[mood];
      this.startFoley(score.foley);
      this.startTanpuraDrone(this.getActiveDroneNote(score));

      if (this.ctx && this.musicGain) {
        const t = this.ctx.currentTime;
        this.musicGain.gain.setValueAtTime(0.02, t);
        this.musicGain.gain.linearRampToValueAtTime(0.72, t + 0.9);
      }

      this.isTransitioning = false;
      this.notifyListeners();
      this.rescheduleLoop();
    }, 660);
  }

  public nextMovement(): void {
    const next = (this.movementIndex + 1) % 3;
    this.stepIndex = 0;
    this.transitionToMovement(next, true);
    if (this.isPlaying) {
      this.scheduleTick();
      this.rescheduleLoop();
    }
  }

  public setMovement(index: number): void {
    const clamped = Math.max(0, Math.min(2, index));
    this.stepIndex = 0;
    this.transitionToMovement(clamped, true);
    if (this.isPlaying) {
      this.scheduleTick();
      this.rescheduleLoop();
    }
  }

  public syncTypingProgress(progressPercent: number): void {
    this.typingProgress = progressPercent;
    if (!this.isPlaying || !this.autoTransitions) return;
    if (progressPercent >= 48 && progressPercent < 52 && this.movementIndex === 0) {
      this.transitionToMovement(1);
    } else if (progressPercent >= 82 && progressPercent < 86 && this.movementIndex !== 2) {
      this.transitionToMovement(2);
    }
  }

  public setVolume(nextVol: number): void {
    this.volume = Math.max(0, Math.min(1, nextVol));
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  public playKeystroke(style: KeystrokeSoundStyle, isError = false): void {
    if (style === 'silent') return;
    const ctx = this.ensureContext();
    if (!this.masterGain) return;
    const now = ctx.currentTime;

    if (isError) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(70, now + 0.06);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.08);
      return;
    }

    if (style === 'quill') {
      // Soft feather-nib parchment stroke (gentle paper friction, no harsh click)
      const dur = 0.036;
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
      const data = buf.getChannelData(0);
      let prev = 0;
      for (let i = 0; i < data.length; i++) {
        const w = Math.random() * 2 - 1;
        prev = prev * 0.5 + w * 0.5;
        const env = Math.sin((Math.PI * i) / data.length);
        data[i] = prev * env;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1950 + Math.random() * 550;
      filter.Q.value = 1.4;

      const gain = ctx.createGain();
      gain.gain.value = 0.065;
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      src.start(now);
    } else {
      // Tactile vintage typewriter key: low mechanical carriage thump + crisp keycap strike
      const thump = ctx.createOscillator();
      const thumpGain = ctx.createGain();
      thump.type = 'triangle';
      thump.frequency.setValueAtTime(165 + Math.random() * 25, now);
      thump.frequency.exponentialRampToValueAtTime(68, now + 0.028);
      thumpGain.gain.setValueAtTime(0.065, now);
      thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
      thump.connect(thumpGain);
      thumpGain.connect(this.masterGain);
      thump.start(now);
      thump.stop(now + 0.036);

      const dur = 0.018;
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (data.length * 0.3));
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1350 + Math.random() * 320;
      filter.Q.value = 1.25;
      const gain = ctx.createGain();
      gain.gain.value = 0.085;
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      src.start(now);
    }
  }
}

export const ambientEngine = new HistoricalAmbientEngine();
