import React, { useEffect, useRef, useState } from 'react';

interface BlackSmokeTransitionProps {
  /** Changes whenever a new letter is opened (including initial open). */
  triggerKey: string;
}

interface SmokePuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseSize: number;
  growRate: number;
  rotation: number;
  rotSpeed: number;
  spriteIndex: number;
  peakAlpha: number;
  delayFrac: number;
  fadeEndFrac: number;
  turbulencePhase: number;
  turbulenceFreq: number;
  turbulenceAmp: number;
}

interface SootMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  wobblePhase: number;
}

const TOTAL_DURATION_MS = 2100;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Generates irregular, multi-lobed charcoal/obsidian cloud textures once
 * so each particle renders as an organic billowing smoke plume rather than a flat circle.
 */
function createSmokeSprites(): HTMLCanvasElement[] {
  const variants = 4;
  const size = 192;
  const sprites: HTMLCanvasElement[] = [];

  for (let v = 0; v < variants; v++) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      sprites.push(canvas);
      continue;
    }

    const cx = size / 2;
    const cy = size / 2;

    // Seeded pseudo-random lobes per variant for varied organic silhouettes
    let seed = (v + 1) * 9301 + 49297;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    // Outer charcoal mist halo
    const outerGrad = ctx.createRadialGradient(cx, cy, size * 0.04, cx, cy, size * 0.48);
    outerGrad.addColorStop(0, 'rgba(7, 6, 6, 0.92)');
    outerGrad.addColorStop(0.42, 'rgba(15, 13, 12, 0.72)');
    outerGrad.addColorStop(0.75, 'rgba(26, 23, 21, 0.28)');
    outerGrad.addColorStop(1, 'rgba(26, 23, 21, 0)');
    ctx.fillStyle = outerGrad;
    ctx.fillRect(0, 0, size, size);

    // 7 overlapping irregular dark lobes to sculpt thick billowing curls
    for (let i = 0; i < 7; i++) {
      const angle = (i / 7) * Math.PI * 2 + rand() * 0.7;
      const dist = size * (0.06 + rand() * 0.14);
      const lx = cx + Math.cos(angle) * dist;
      const ly = cy + Math.sin(angle) * dist;
      const lr = size * (0.18 + rand() * 0.16);
      const shade = Math.floor(4 + rand() * 16);
      const lobeAlpha = 0.42 + rand() * 0.34;

      const grad = ctx.createRadialGradient(lx, ly, lr * 0.08, lx, ly, lr);
      grad.addColorStop(0, `rgba(${shade}, ${Math.max(2, shade - 1)}, ${Math.max(2, shade - 2)}, ${lobeAlpha})`);
      grad.addColorStop(0.55, `rgba(${shade + 8}, ${shade + 6}, ${shade + 5}, ${lobeAlpha * 0.55})`);
      grad.addColorStop(1, 'rgba(18, 16, 15, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(lx, ly, lr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dense ink-black heart
    const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, size * 0.24);
    coreGrad.addColorStop(0, 'rgba(4, 3, 3, 0.85)');
    coreGrad.addColorStop(0.6, 'rgba(10, 9, 8, 0.45)');
    coreGrad.addColorStop(1, 'rgba(10, 9, 8, 0)');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.24, 0, Math.PI * 2);
    ctx.fill();

    sprites.push(canvas);
  }

  return sprites;
}

export const BlackSmokeTransition: React.FC<BlackSmokeTransitionProps> = ({ triggerKey }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spritesRef = useRef<HTMLCanvasElement[] | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(false);
      return;
    }

    setIsVisible(true);

    if (!spritesRef.current) {
      spritesRef.current = createSmokeSprites();
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const width = Math.max(320, rect.width || 680);
    const height = Math.max(320, rect.height || 560);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const puffs: SmokePuff[] = [];
    const sprites = spritesRef.current;

    // 1. Dense jittered curtain puffs covering the full manuscript desk
    const cols = 6;
    const rows = 5;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cellW = width / cols;
        const cellH = height / rows;
        const x = (c + 0.5) * cellW + (Math.random() - 0.5) * cellW * 0.65;
        const y = (r + 0.5) * cellH + (Math.random() - 0.5) * cellH * 0.65;
        const dxCenter = (x - width * 0.5) / (width * 0.5);
        const dyCenter = (y - height * 0.45) / (height * 0.5);

        puffs.push({
          x,
          y,
          vx: dxCenter * (28 + Math.random() * 44) + (Math.random() - 0.5) * 24,
          vy: -26 - Math.random() * 46 + dyCenter * 18,
          baseSize: Math.max(width, height) * (0.28 + Math.random() * 0.14),
          growRate: 0.42 + Math.random() * 0.35,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.85,
          spriteIndex: Math.floor(Math.random() * sprites.length),
          peakAlpha: 0.84 + Math.random() * 0.15,
          delayFrac: Math.random() * 0.03,
          fadeEndFrac: 0.66 + Math.random() * 0.28,
          turbulencePhase: Math.random() * Math.PI * 2,
          turbulenceFreq: 2.2 + Math.random() * 2.4,
          turbulenceAmp: 12 + Math.random() * 20
        });
      }
    }

    // 2. Swirling central & edge plumes that billow outward as the page opens
    const extraPlumes = 28;
    for (let i = 0; i < extraPlumes; i++) {
      const angle = (i / extraPlumes) * Math.PI * 2 + Math.random() * 0.3;
      const spread = 0.08 + Math.random() * 0.44;
      const x = width * 0.5 + Math.cos(angle) * width * spread;
      const y = height * 0.44 + Math.sin(angle) * height * spread;

      puffs.push({
        x,
        y,
        vx: Math.cos(angle) * (42 + Math.random() * 68),
        vy: Math.sin(angle) * (20 + Math.random() * 34) - (30 + Math.random() * 42),
        baseSize: Math.max(width, height) * (0.22 + Math.random() * 0.16),
        growRate: 0.55 + Math.random() * 0.45,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 1.25,
        spriteIndex: Math.floor(Math.random() * sprites.length),
        peakAlpha: 0.78 + Math.random() * 0.2,
        delayFrac: Math.random() * 0.05,
        fadeEndFrac: 0.58 + Math.random() * 0.38,
        turbulencePhase: Math.random() * Math.PI * 2,
        turbulenceFreq: 2.8 + Math.random() * 2.5,
        turbulenceAmp: 18 + Math.random() * 26
      });
    }

    // 3. Delicate drifting soot motes that linger briefly as the smoke clears
    const motes: SootMote[] = Array.from({ length: 26 }, () => ({
      x: Math.random() * width,
      y: height * (0.15 + Math.random() * 0.8),
      vx: (Math.random() - 0.5) * 32,
      vy: -(24 + Math.random() * 48),
      radius: 1.1 + Math.random() * 2.1,
      alpha: 0.35 + Math.random() * 0.4,
      wobblePhase: Math.random() * Math.PI * 2
    }));

    let animId = 0;
    let startTs: number | null = null;
    let prevTs: number | null = null;

    const renderFrame = (ts: number) => {
      if (startTs === null) {
        startTs = ts;
        prevTs = ts;
      }

      const elapsed = ts - startTs;
      const dt = Math.min(0.05, Math.max(0.001, (ts - (prevTs ?? ts)) / 1000));
      prevTs = ts;

      const progress = Math.min(1, elapsed / TOTAL_DURATION_MS);

      ctx.clearRect(0, 0, width, height);

      // Thick ink-black base mist that holds briefly so text emerges out of darkness, then parts
      const baseVeilAlpha =
        progress < 0.18
          ? 0.92
          : Math.max(0, 0.92 * (1 - smoothstep(0.18, 0.68, progress)));

      if (baseVeilAlpha > 0.005) {
        const bgGrad = ctx.createRadialGradient(
          width * 0.5,
          height * 0.42,
          width * 0.08,
          width * 0.5,
          height * 0.5,
          Math.max(width, height) * 0.8
        );
        bgGrad.addColorStop(0, `rgba(6, 5, 5, ${baseVeilAlpha})`);
        bgGrad.addColorStop(0.55, `rgba(12, 10, 9, ${baseVeilAlpha * 0.94})`);
        bgGrad.addColorStop(1, `rgba(18, 15, 14, ${baseVeilAlpha * 0.86})`);
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // Draw volumetric smoke puffs
      for (let i = 0; i < puffs.length; i++) {
        const p = puffs[i];

        // Accelerate outward parting gently after the initial dense cloud bloom
        const partingBoost = 0.45 + smoothstep(0.15, 0.85, progress) * 1.15;
        const curlX =
          Math.sin(progress * p.turbulenceFreq * Math.PI + p.turbulencePhase) * p.turbulenceAmp;
        const curlY =
          Math.cos(progress * (p.turbulenceFreq * 0.8) * Math.PI + p.turbulencePhase) *
          (p.turbulenceAmp * 0.5);

        p.x += (p.vx * partingBoost + curlX) * dt;
        p.y += (p.vy * partingBoost + curlY) * dt;
        p.rotation += p.rotSpeed * dt;

        // Envelope: quick thick bloom, sustained heavy cover, smooth wisp dissipation
        const attack = progress < 0.1 ? smoothstep(0, 0.1, progress + p.delayFrac) : 1;
        const decay = 1 - smoothstep(0.24, p.fadeEndFrac, progress);
        const alpha = p.peakAlpha * attack * decay;

        if (alpha <= 0.004) continue;

        const scale = 0.88 + progress * p.growRate;
        const drawSize = p.baseSize * scale;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.drawImage(
          sprites[p.spriteIndex],
          -drawSize / 2,
          -drawSize / 2,
          drawSize,
          drawSize
        );
        ctx.restore();
      }

      // Draw fine rising dark soot specks as the smoke parts
      const moteEnvelope =
        progress < 0.18
          ? smoothstep(0.04, 0.18, progress)
          : 1 - smoothstep(0.55, 0.98, progress);

      if (moteEnvelope > 0.01) {
        for (let i = 0; i < motes.length; i++) {
          const m = motes[i];
          m.x += (m.vx + Math.sin(progress * 8 + m.wobblePhase) * 14) * dt;
          m.y += m.vy * dt;

          ctx.fillStyle = `rgba(14, 12, 11, ${m.alpha * moteEnvelope})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (elapsed < TOTAL_DURATION_MS) {
        animId = window.requestAnimationFrame(renderFrame);
      } else {
        setIsVisible(false);
      }
    };

    animId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(animId);
    };
  }, [triggerKey]);

  if (!isVisible) return null;

  return (
    <div
      key={triggerKey}
      aria-hidden="true"
      className="ll-smoke-overlay absolute inset-0 z-30 pointer-events-none select-none overflow-hidden rounded-xl"
    >
      {/* Instant dark ink veil on frame 0 before canvas rAF paints, fading cleanly as canvas takes over */}
      <div className="ll-smoke-initial-veil absolute inset-0" />
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};
