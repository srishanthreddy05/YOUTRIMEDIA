"use client";

import { useEffect, useRef, useState } from 'react';

// ─── YoutoriIntro (canvas animation) ────────────────────────────────────────
function getYLogoPoints(cx: number, cy: number, scale: number) {
  const pts: { x: number; y: number }[] = [];

  const leftArmSteps = 28;
  for (let i = 0; i <= leftArmSteps; i++) {
    const t = i / leftArmSteps;
    pts.push({ x: cx + scale * (-0.55 + t * 0.55), y: cy + scale * (-0.65 + t * 0.25) });
  }

  const rightArmSteps = 28;
  for (let i = 0; i <= rightArmSteps; i++) {
    const t = i / rightArmSteps;
    pts.push({ x: cx + scale * (0.55 - t * 0.55), y: cy + scale * (-0.65 + t * 0.25) });
  }

  const stemSteps = 22;
  for (let i = 1; i <= stemSteps; i++) {
    const t = i / stemSteps;
    pts.push({ x: cx + scale * 0, y: cy + scale * (-0.4 + t * 0.85) });
  }

  const thickPts: { x: number; y: number }[] = [];
  pts.forEach((p) => {
    thickPts.push(p);
    thickPts.push({ x: p.x + scale * 0.04, y: p.y + scale * 0.01 });
    thickPts.push({ x: p.x - scale * 0.04, y: p.y - scale * 0.01 });
  });

  return thickPts;
}

type Particle = {
  x: number;
  y: number;
  tx: number;
  ty: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  speed: number;
};

const PHASE_DURATIONS = {
  orbit: 2200,
  converge: 1800,
  hold: 1400,
  reveal: 1200,
};

export default function YoutoriIntro() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animRef = useRef<number>(0);
  const startRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const [showText, setShowText] = useState(false);
  const [textOpacity, setTextOpacity] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    const init = () => {
      const W = canvas.width;
      const H = canvas.height;
      const cx = W / 2;
      const cy = H / 2;
      const scale = Math.min(W, H) * 0.36;

      const targets = getYLogoPoints(cx, cy - scale * 0.05, scale);
      const N = targets.length;

      particlesRef.current = targets.map((t, i) => {
        const angle = (i / N) * Math.PI * 2;
        const r = Math.min(W, H) * (0.18 + Math.random() * 0.14);
        return {
          x: cx + Math.cos(angle) * r,
          y: cy + Math.sin(angle) * r * 0.6,
          tx: t.x,
          ty: t.y,
          ox: cx + Math.cos(angle) * r,
          oy: cy + Math.sin(angle) * r * 0.6,
          vx: 0,
          vy: 0,
          size: 1.2 + Math.random() * 1.4,
          alpha: 0.6 + Math.random() * 0.4,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 0.8,
        } as Particle;
      });
    };

    resize();
    window.addEventListener('resize', resize);

    const totalDuration =
      PHASE_DURATIONS.orbit +
      PHASE_DURATIONS.converge +
      PHASE_DURATIONS.hold +
      PHASE_DURATIONS.reveal;

    let textStarted = false;

    const draw = (ts: number) => {
      if (!startRef.current) startRef.current = ts;
      const elapsed = ts - startRef.current;

      const W = canvas.width;
      const H = canvas.height;

      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, W, H);

      const particles = particlesRef.current;
      const N = particles.length;

      if (elapsed < PHASE_DURATIONS.orbit) {
        const cx = W / 2;
        const cy = H / 2;

        particles.forEach((p, i) => {
          const angle = (i / N) * Math.PI * 2 + elapsed * 0.0008 * p.speed;
          const r = Math.min(W, H) * (0.15 + 0.1 * Math.sin(p.phase + elapsed * 0.001));
          p.x = cx + Math.cos(angle) * r;
          p.y = cy + Math.sin(angle) * r * 0.55;

          const a = p.alpha * Math.min(1, (elapsed / PHASE_DURATIONS.orbit) * 3);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${a})`;
          ctx.fill();
        });

      } else if (elapsed < PHASE_DURATIONS.orbit + PHASE_DURATIONS.converge) {
        particles.forEach((p) => {
          p.x = p.x + (p.tx - p.x) * 0.06;
          p.y = p.y + (p.ty - p.y) * 0.06;

          const a = p.alpha;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${a})`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.5);
          g.addColorStop(0, `rgba(255,255,255,${a * 0.18})`);
          g.addColorStop(1, 'transparent');
          ctx.fillStyle = g;
          ctx.fill();
        });

      } else if (elapsed < PHASE_DURATIONS.orbit + PHASE_DURATIONS.converge + PHASE_DURATIONS.hold) {
        const phaseElapsed = elapsed - PHASE_DURATIONS.orbit - PHASE_DURATIONS.converge;
        const pulse = 0.85 + 0.15 * Math.sin(phaseElapsed * 0.005);

        particles.forEach((p) => {
          p.x = p.x + (p.tx - p.x) * 0.15;
          p.y = p.y + (p.ty - p.y) * 0.15;

          const a = p.alpha * pulse;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * pulse, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${a})`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 3 * pulse, 0, Math.PI * 2);
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3 * pulse);
          g.addColorStop(0, `rgba(210,180,255,${a * 0.22})`);
          g.addColorStop(1, 'transparent');
          ctx.fillStyle = g;
          ctx.fill();
        });

        if (!textStarted) {
          textStarted = true;
          setShowText(true);
        }

      } else {
        const phaseElapsed =
          elapsed - PHASE_DURATIONS.orbit - PHASE_DURATIONS.converge - PHASE_DURATIONS.hold;
        const fadeOut = Math.max(0, 1 - phaseElapsed / PHASE_DURATIONS.reveal);

        setTextOpacity(Math.min(1, phaseElapsed / (PHASE_DURATIONS.reveal * 0.6)));

        particles.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${p.alpha * fadeOut})`;
          ctx.fill();
        });

        if (elapsed > totalDuration + 600) {
          cancelAnimationFrame(animRef.current);
          setDone(true);
          // signal completion via a DOM event so parent (client) can react
          try {
            window.dispatchEvent(new Event('introComplete'))
          } catch (e) {
            // ignore
          }
          return;
        }
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  if (done) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {showText && (
        <div
          className="relative z-10 flex flex-col items-center gap-2"
          style={{ opacity: textOpacity, marginTop: '52%' }}
        >
          <span
            style={{
              fontFamily: "'Futura', 'Trebuchet MS', sans-serif",
              fontSize: 'clamp(1.8rem, 5vw, 3.2rem)',
              fontWeight: 300,
              letterSpacing: '0.55em',
              color: '#ffffff',
              textTransform: 'uppercase',
              paddingLeft: '0.55em',
            }}
          >
            YOUTORI
          </span>
          <span
            style={{
              fontFamily: "'Futura', 'Trebuchet MS', sans-serif",
              fontSize: 'clamp(0.5rem, 1.2vw, 0.75rem)',
              fontWeight: 400,
              letterSpacing: '0.3em',
              color: 'rgba(255,255,255,0.45)',
              textTransform: 'uppercase',
            }}
          >
            DRONE LIGHT SHOWS
          </span>
        </div>
      )}
    </div>
  );
}
