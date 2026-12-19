import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Flame, CloudRain, Sun, Leaf } from 'lucide-react';
import type { HistoricalLetter, InteractiveHotspot } from '../data/letters';

interface InteractiveSceneFrameProps {
  letter: HistoricalLetter;
  progress: number; // 0 to 100
  keystrokePulse: number; // incremented on each keystroke
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  color: string;
  kind: 'leaf' | 'petal' | 'rain' | 'mote';
}

export const InteractiveSceneFrame: React.FC<InteractiveSceneFrameProps> = ({
  letter,
  progress,
  keystrokePulse
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [imgError, setImgError] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [warmthBoost, setWarmthBoost] = useState(0);
  const [weatherIntensity, setWeatherIntensity] = useState(1);
  const [autumnDrift, setAutumnDrift] = useState(false);
  const [shimmerTick, setShimmerTick] = useState(0);
  const [activeHint, setActiveHint] = useState<string | null>(null);
  const [quillTilt, setQuillTilt] = useState(0);

  const pulseRef = useRef(0);
  const progressRef = useRef(progress);
  const warmthRef = useRef(warmthBoost);
  const weatherRef = useRef(weatherIntensity);
  const autumnRef = useRef(autumnDrift);

  useEffect(() => {
    setImgError(false);
    setWarmthBoost(0);
    setWeatherIntensity(1);
    setAutumnDrift(letter.atmosphere === 'dawn-sunbeams' || letter.atmosphere === 'courtyard-petals');
    setActiveHint(null);
  }, [letter.id, letter.atmosphere]);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    warmthRef.current = warmthBoost;
  }, [warmthBoost]);

  useEffect(() => {
    weatherRef.current = weatherIntensity;
  }, [weatherIntensity]);

  useEffect(() => {
    autumnRef.current = autumnDrift;
  }, [autumnDrift]);

  useEffect(() => {
    if (keystrokePulse > 0) {
      pulseRef.current = Math.min(1.6, pulseRef.current + 0.45);
      // Gentle rhythmic dip of the moving ink quill on each keystroke
      setQuillTilt((prev) => (prev === -6 ? -12 : -6));
      const timer = window.setTimeout(() => setQuillTilt(0), 160);
      return () => window.clearTimeout(timer);
    }
  }, [keystrokePulse]);

  const currentBeat =
    [...letter.beats].reverse().find((b) => progress >= b.threshold) ?? letter.beats[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x: nx * -8, y: ny * -5 });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const showHint = (text: string) => {
    setActiveHint(text);
    window.setTimeout(() => {
      setActiveHint((curr) => (curr === text ? null : curr));
    }, 2200);
  };

  const handleHotspotClick = (spot: InteractiveHotspot) => {
    if (spot.effect === 'warmth') {
      setWarmthBoost((prev) => (prev >= 0.6 ? 0 : prev + 0.3));
      showHint(spot.label);
    } else if (spot.effect === 'weather') {
      setWeatherIntensity((prev) => (prev >= 2 ? 1 : prev + 0.5));
      showHint(spot.label);
    } else {
      setShimmerTick((t) => t + 1);
      pulseRef.current = 1.8;
      showHint(spot.label);
    }
  };

  const toggleAutumnLeaves = () => {
    const next = !autumnDrift;
    setAutumnDrift(next);
    showHint(next ? 'Autumn leaves drifting' : 'Ambient drift restored');
  };

  // Real-time atmospheric canvas loop (flickering candlelight, falling autumn leaves, rain, fireflies)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let width = 800;
    let height = 450;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const leafColors = [
      'rgba(217, 119, 6, 0.78)',
      'rgba(180, 83, 9, 0.78)',
      'rgba(154, 52, 18, 0.75)',
      'rgba(234, 179, 8, 0.72)'
    ];

    const createParticles = (): Particle[] => {
      const isRainScene =
        letter.atmosphere === 'twilight-rain' || letter.atmosphere === 'cafe-rain';
      const count = isRainScene ? 72 : 38;
      const list: Particle[] = [];

      for (let i = 0; i < count; i++) {
        let color = 'rgba(255, 226, 170, 0.7)';
        let size = 1.8 + Math.random() * 2.4;
        let vx = (Math.random() - 0.5) * 0.35;
        let vy = -0.2 - Math.random() * 0.3;
        let kind: Particle['kind'] = 'mote';

        if (letter.atmosphere === 'candle-blossoms') {
          if (i % 3 === 0) {
            kind = 'petal';
            color = 'rgba(255, 224, 232, 0.76)';
            size = 3.2 + Math.random() * 3;
            vx = 0.35 + Math.random() * 0.45;
            vy = 0.28 + Math.random() * 0.42;
          } else {
            color = 'rgba(255, 212, 145, 0.65)';
          }
        } else if (isRainScene) {
          kind = 'rain';
          color = 'rgba(215, 228, 245, 0.42)';
          size = 1 + Math.random() * 1.2;
          vx = -0.55;
          vy = 4.2 + Math.random() * 3.5;
        } else if (letter.atmosphere === 'dawn-sunbeams') {
          if (i % 4 === 0) {
            kind = 'leaf';
            color = leafColors[i % leafColors.length];
            size = 4 + Math.random() * 3.5;
            vx = 0.4 + Math.random() * 0.45;
            vy = 0.45 + Math.random() * 0.4;
          } else {
            color = 'rgba(255, 236, 185, 0.68)';
            vx = 0.15 + Math.random() * 0.2;
            vy = -0.15 + Math.random() * 0.2;
          }
        } else if (letter.atmosphere === 'conservatory-fireflies') {
          color = 'rgba(252, 224, 120, 0.85)';
          size = 2 + Math.random() * 2.4;
          vx = (Math.random() - 0.5) * 0.45;
          vy = (Math.random() - 0.5) * 0.35;
        } else if (letter.atmosphere === 'courtyard-petals') {
          if (i % 2 === 0) {
            kind = 'petal';
            color = 'rgba(220, 48, 82, 0.75)';
            size = 3.5 + Math.random() * 3.2;
            vx = 0.3 + Math.random() * 0.4;
            vy = 0.28 + Math.random() * 0.35;
          } else {
            color = 'rgba(255, 226, 175, 0.62)';
          }
        }

        list.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx,
          vy,
          size,
          alpha: 0.28 + Math.random() * 0.62,
          phase: Math.random() * Math.PI * 2,
          color,
          kind
        });
      }

      // Dedicated falling autumn leaves layer (activated by default on select scenes or via user toggle)
      for (let j = 0; j < 14; j++) {
        list.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: 0.35 + Math.random() * 0.5,
          vy: 0.5 + Math.random() * 0.55,
          size: 4.5 + Math.random() * 4,
          alpha: 0.72,
          phase: Math.random() * Math.PI * 2,
          color: leafColors[j % leafColors.length],
          kind: 'leaf'
        });
      }

      return list;
    };

    const particles = createParticles();
    let time = 0;

    const drawAutumnLeaf = (
      x: number,
      y: number,
      size: number,
      angle: number,
      color: string,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.quadraticCurveTo(size * 0.9, -size * 0.2, 0, size);
      ctx.quadraticCurveTo(-size * 0.9, -size * 0.2, 0, -size);
      ctx.fill();
      // Delicate central leaf vein
      ctx.strokeStyle = 'rgba(255, 240, 210, 0.35)';
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.7);
      ctx.lineTo(0, size * 0.85);
      ctx.stroke();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.016;
      pulseRef.current = Math.max(0, pulseRef.current * 0.94);

      const progNorm = progressRef.current / 100;
      const boost = warmthRef.current;
      const wMult = weatherRef.current;
      const showExtraLeaves = autumnRef.current;
      const flicker = prefersReduced
        ? 1
        : 0.92 + Math.sin(time * 4.7) * 0.055 + Math.sin(time * 11.3) * 0.03 + pulseRef.current * 0.18;

      // 1. Dynamic flickering candle / lantern halo responding to typing progress & cadence
      const lx = letter.lightSource.x * width;
      const ly = letter.lightSource.y * height;
      const baseRadius = Math.max(width, height) * (0.28 + progNorm * 0.14 + boost * 0.16);
      const grad = ctx.createRadialGradient(lx, ly, 4, lx, ly, baseRadius * flicker);
      const glowAlpha = Math.min(0.7, 0.24 + progNorm * 0.2 + boost * 0.24 + pulseRef.current * 0.14);

      grad.addColorStop(0, letter.lightSource.color.replace(/[\d.]+\)$/, `${glowAlpha})`));
      grad.addColorStop(0.55, letter.lightSource.color.replace(/[\d.]+\)$/, `${glowAlpha * 0.35})`));
      grad.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Flickering flame teardrop right on candle/lamp sources
      if (
        (letter.atmosphere === 'candle-blossoms' || letter.atmosphere === 'conservatory-fireflies') &&
        !prefersReduced
      ) {
        const swayX = Math.sin(time * 6.2) * 1.4;
        const flameH = 14 * (0.9 + pulseRef.current * 0.22 + boost * 0.2);
        const flameGrad = ctx.createRadialGradient(lx + swayX, ly - 4, 1, lx + swayX, ly - 4, flameH * 1.4);
        flameGrad.addColorStop(0, 'rgba(255, 250, 220, 0.95)');
        flameGrad.addColorStop(0.45, 'rgba(255, 180, 70, 0.55)');
        flameGrad.addColorStop(1, 'rgba(255, 140, 40, 0)');
        ctx.fillStyle = flameGrad;
        ctx.beginPath();
        ctx.ellipse(lx + swayX, ly - 5, 5.5, flameH, swayX * 0.04, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dawn sunbeams
      if (letter.atmosphere === 'dawn-sunbeams') {
        const beamGrad = ctx.createLinearGradient(width * 0.1, 0, width * 0.65, height);
        beamGrad.addColorStop(0, `rgba(255, 232, 180, ${0.14 + progNorm * 0.1 + boost * 0.08})`);
        beamGrad.addColorStop(1, 'rgba(255, 232, 180, 0)');
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(width * 0.1, height * 0.1);
        ctx.lineTo(width * 0.36, height * 0.1);
        ctx.lineTo(width * 0.78, height);
        ctx.lineTo(width * 0.34, height);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // 2. Particles: falling autumn leaves, blossoms, rain, and glowing motes
      if (!prefersReduced) {
        const speedBoost = 1 + pulseRef.current * 0.42;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (p.kind === 'leaf' && !showExtraLeaves && letter.atmosphere !== 'dawn-sunbeams') {
            continue;
          }

          p.phase += 0.03;

          if (p.kind === 'rain') {
            p.x += p.vx * wMult;
            p.y += p.vy * wMult * speedBoost;
            if (p.y > height + 20) {
              p.y = -20;
              p.x = Math.random() * (width + 120);
            }
            if (p.x < -20) p.x = width + 10;

            ctx.strokeStyle = p.color;
            ctx.lineWidth = p.size * 0.75;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x + p.vx * 2.4, p.y + p.vy * 2.4);
            ctx.stroke();
          } else if (p.kind === 'leaf') {
            const tumble = Math.sin(p.phase * 0.9) * 0.65;
            p.x += (p.vx + tumble) * wMult * speedBoost;
            p.y += p.vy * wMult * speedBoost;
            if (p.x > width + 25) p.x = -20;
            if (p.y > height + 25) {
              p.y = -20;
              p.x = Math.random() * width;
            }
            drawAutumnLeaf(
              p.x,
              p.y,
              p.size,
              Math.sin(p.phase) * 0.9,
              p.color,
              Math.min(0.88, p.alpha * (0.75 + progNorm * 0.25))
            );
          } else {
            const sway = Math.sin(p.phase) * 0.35;
            p.x += (p.vx + sway) * wMult * speedBoost;
            p.y += p.vy * wMult * speedBoost;

            if (p.x > width + 20) p.x = -15;
            if (p.x < -20) p.x = width + 15;
            if (p.y > height + 20) p.y = -15;
            if (p.y < -20) p.y = height + 15;

            const pulseAlpha =
              p.alpha * (0.55 + 0.45 * Math.sin(p.phase * 1.4)) * (0.8 + progNorm * 0.35);

            ctx.save();
            ctx.globalAlpha = Math.min(0.95, pulseAlpha);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            if (p.kind === 'petal') {
              ctx.translate(p.x, p.y);
              ctx.rotate(p.phase * 0.7);
              ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
            } else {
              ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            }
            ctx.fill();
            ctx.restore();
          }
        }
      }

      // 3. Soft steam wisp for Prague cafe teacup
      if (letter.atmosphere === 'cafe-rain' && !prefersReduced) {
        ctx.save();
        ctx.strokeStyle = `rgba(245, 240, 232, ${0.14 + pulseRef.current * 0.1})`;
        ctx.lineWidth = 2;
        for (let s = 0; s < 3; s++) {
          ctx.beginPath();
          const sx = width * 0.52 + (s - 1) * 7;
          const sy = height * 0.72;
          ctx.moveTo(sx, sy);
          ctx.bezierCurveTo(
            sx - 8 + Math.sin(time * 1.6 + s) * 6,
            sy - 22,
            sx + 8 + Math.cos(time * 1.4 + s) * 6,
            sy - 46,
            sx + Math.sin(time + s) * 10,
            sy - 74
          );
          ctx.stroke();
        }
        ctx.restore();
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [letter, shimmerTick]);

  const getHotspotIcon = (effect: InteractiveHotspot['effect']) => {
    if (effect === 'warmth') return <Flame className="w-3.5 h-3.5" />;
    if (effect === 'weather') return <CloudRain className="w-3.5 h-3.5" />;
    return <Sparkles className="w-3.5 h-3.5" />;
  };

  return (
    <figure className="flex flex-col">
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full aspect-[16/9] overflow-hidden rounded-xl border border-[#E4DDD0] dark:border-[#2E2824] bg-[#221E1B] shadow-sm select-none group"
      >
        {/* Artwork layer with subtle cursor parallax */}
        {!imgError ? (
          <img
            src={letter.sceneImage}
            alt={letter.sceneAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            style={{
              transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.04)`
            }}
            className="w-full h-full object-cover transition-transform duration-300 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#2B2520] via-[#1C1815] to-[#120F0D] text-[#E8DFD1] p-8 text-center">
            <Sun className="w-8 h-8 mb-3 opacity-60" />
            <p className="font-editorial text-2xl">{letter.title}</p>
            <p className="text-xs opacity-70 mt-1">
              {letter.location} · {letter.year}
            </p>
          </div>
        )}

        {/* Living atmospheric canvas overlay */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        {/* Interactive scene hotspots */}
        {letter.hotspots.map((spot) => (
          <button
            key={spot.id}
            type="button"
            onClick={() => handleHotspotClick(spot)}
            style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
            title={spot.label}
            aria-label={spot.label}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/35 hover:bg-black/60 text-amber-100/90 border border-amber-100/35 backdrop-blur-xs flex items-center justify-center opacity-75 group-hover:opacity-100 transition-all duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 cursor-pointer"
          >
            {getHotspotIcon(spot.effect)}
          </button>
        ))}

        {/* Falling autumn leaves framing toggle in top-left corner */}
        <button
          type="button"
          onClick={toggleAutumnLeaves}
          title={autumnDrift ? 'Pause autumn leaves' : 'Release autumn leaves'}
          aria-label={autumnDrift ? 'Pause autumn leaves' : 'Release autumn leaves'}
          className={`absolute top-3.5 left-3.5 px-2.5 py-1.5 rounded-md backdrop-blur-xs text-xs font-ui flex items-center gap-1.5 border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            autumnDrift
              ? 'bg-amber-950/70 border-amber-200/40 text-amber-100'
              : 'bg-black/45 border-white/20 text-stone-200 hover:bg-black/65'
          }`}
        >
          <Leaf className="w-3.5 h-3.5" />
          <span>Autumn Leaves</span>
        </button>

        {/* Transient feedback when user interacts with scene */}
        {activeHint && (
          <div className="absolute top-3.5 right-3.5 px-3 py-1.5 rounded-md bg-black/65 backdrop-blur-xs text-amber-50 text-xs font-ui tracking-wide pointer-events-none transition-opacity duration-200">
            {activeHint}
          </div>
        )}

        {/* Measured contrast scrim with live narrative scene beat */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent pt-12 pb-5 px-5 flex items-end justify-between gap-4 pointer-events-none">
          <div className="max-w-xl">
            <p className="text-xs font-ui text-amber-100/75 tracking-wide">
              {letter.location} · {letter.dateWritten}
            </p>
            <p className="font-editorial italic text-lg sm:text-xl text-stone-100 leading-snug mt-0.5">
              {currentBeat.caption}
            </p>
          </div>
          <div className="hidden sm:block text-right shrink-0">
            <p className="font-metrics text-xs text-stone-300/85">
              {Math.round(progress)}% Illuminated
            </p>
          </div>
        </div>

        {/* Gently moving ink quill gliding along the bottom frame border with typing progress */}
        <div
          aria-hidden="true"
          className="absolute bottom-1.5 inset-x-5 h-5 pointer-events-none"
        >
          <div className="absolute bottom-0 inset-x-0 h-[1px] bg-amber-100/25" />
          <div
            className="absolute bottom-0 left-0 h-[1.5px] bg-amber-200/80 transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
          <div
            className="absolute bottom-0 -translate-x-1 transition-all duration-150 ease-out"
            style={{
              left: `calc(${Math.min(98, progress)}%)`,
              transform: `rotate(${quillTilt}deg)`,
              transformOrigin: 'bottom left'
            }}
          >
            {/* Delicate Feather Ink Quill SVG */}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="text-amber-100 drop-shadow-sm"
            >
              <path
                d="M20.24 3.76a6 6 0 0 0-8.49 0L4 11.5V19h7.5l7.74-7.74a6 6 0 0 0 0-8.49Z"
                fill="currentColor"
                fillOpacity="0.22"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M16 8 2 22"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
              <path
                d="M17.5 14H9"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Archival figure caption below frame */}
      <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E655B] dark:text-[#9E9387]">
        <span className="font-editorial italic text-sm">
          {letter.archiveCode} — Click markers inside the frame to trim light, stir leaves, or type to guide the quill.
        </span>
        <span className="font-ui">
          {letter.author} to {letter.recipient}
        </span>
      </figcaption>
    </figure>
  );
};
