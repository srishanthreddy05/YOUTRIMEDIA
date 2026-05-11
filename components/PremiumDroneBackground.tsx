"use client";

import { useEffect, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import * as THREE from "three";

type ParticleState = {
  velocity: number;
  sway: number;
  phase: number;
  baseX: number;
};

const GRID_COLOR = new THREE.Color("#4E85BF");
const PARTICLE_COLOR = new THREE.Color("#89AACC");

function createGridGeometry() {
  const vertices: number[] = [];
  const half = 17;
  const depth = 34;

  for (let i = -half; i <= half; i += 1) {
    vertices.push(i, 0, -depth, i, 0, 7);
    vertices.push(-half, 0, i - 10, half, 0, i - 10);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  return geometry;
}

function createParticleGeometry(isMobile: boolean) {
  const count = isMobile ? 70 : 140;
  const positions = new Float32Array(count * 3);
  const states: ParticleState[] = [];

  for (let i = 0; i < count; i += 1) {
    const index = i * 3;
    const x = (Math.random() - 0.5) * 26;
    positions[index] = x;
    positions[index + 1] = Math.random() * 11 - 2;
    positions[index + 2] = Math.random() * -22 + 5;
    states.push({
      velocity: 0.003 + Math.random() * 0.009,
      sway: 0.04 + Math.random() * 0.16,
      phase: Math.random() * Math.PI * 2,
      baseX: x,
    });
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return { geometry, states };
}

function useDroneScene(canvasRef: React.RefObject<HTMLCanvasElement | null>, stateRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.75));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 80);
    camera.position.set(0, 5.8, 10);
    camera.lookAt(0, 0.2, -8);

    const grid = new THREE.LineSegments(
      createGridGeometry(),
      new THREE.LineBasicMaterial({
        color: GRID_COLOR,
        transparent: true,
        opacity: 0.018,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    grid.position.y = -2.5;
    grid.rotation.x = -0.1;
    scene.add(grid);

    const { geometry: particleGeometry, states } = createParticleGeometry(isMobile);
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: PARTICLE_COLOR,
        transparent: true,
        opacity: 0.05,
        size: isMobile ? 0.026 : 0.034,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    scene.add(particles);

    const uniforms = {
      gridOpacity: { value: 0.018 },
      particleOpacity: { value: 0.05 },
      drift: { value: 0 },
    };

    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const introTimeline = gsap.timeline({ paused: true });
    introTimeline
      .to(uniforms.gridOpacity, { value: 0.072, duration: 2.2, ease: "sine.inOut" }, 0)
      .to(uniforms.particleOpacity, { value: 0.16, duration: 2.6, ease: "sine.inOut" }, 0.15)
      .to(stateRef.current, { "--drone-bg-sharpness": 1, "--drone-bg-intensity": 1, duration: 2.4, ease: "sine.inOut" }, 0);

    const breathingTimeline = gsap.timeline({ repeat: -1, yoyo: true });
    breathingTimeline.to(stateRef.current, {
      "--drone-bg-breath": 1,
      duration: 10,
      ease: "sine.inOut",
    });

    const onIntroComplete = () => introTimeline.play();
    window.addEventListener("introComplete", onIntroComplete);
    const fallbackIntro = window.setTimeout(onIntroComplete, 1400);

    let rafId = 0;
    let last = performance.now();

    const render = (time: number) => {
      const delta = Math.min(time - last, 40);
      last = time;
      const t = time * 0.001;

      if (!prefersReducedMotion) {
        uniforms.drift.value += delta * 0.00003;
        grid.position.z = ((t * 0.38) % 2) - 1;
        grid.position.x = Math.sin(t * 0.12) * 0.08;
        grid.rotation.z = Math.sin(t * 0.08) * 0.018;

        const positions = particleGeometry.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < states.length; i += 1) {
          const index = i * 3;
          const state = states[i];
          const y = positions.getY(i) + state.velocity * delta;
          positions.array[index] = state.baseX + Math.sin(t * 0.35 + state.phase) * state.sway;
          positions.array[index + 1] = y > 9 ? -2.5 : y;
        }
        positions.needsUpdate = true;
      }

      (grid.material as THREE.LineBasicMaterial).opacity = uniforms.gridOpacity.value;
      (particles.material as THREE.PointsMaterial).opacity = uniforms.particleOpacity.value;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    rafId = requestAnimationFrame(render);

    return () => {
      window.clearTimeout(fallbackIntro);
      window.removeEventListener("introComplete", onIntroComplete);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
      introTimeline.kill();
      breathingTimeline.kill();
      grid.geometry.dispose();
      (grid.material as THREE.Material).dispose();
      particleGeometry.dispose();
      (particles.material as THREE.Material).dispose();
      renderer.dispose();
    };
  }, [canvasRef, stateRef]);
}

const glowOrbs = [
  { className: "left-[8%] top-[8%] h-[34rem] w-[34rem]", color: "rgba(137,170,204,0.22)", duration: 18, x: [0, 36, -18, 0], y: [0, -28, 22, 0] },
  { className: "right-[6%] top-[18%] h-[28rem] w-[28rem]", color: "rgba(78,133,191,0.2)", duration: 16, x: [0, -30, 18, 0], y: [0, 24, -16, 0] },
  { className: "bottom-[8%] left-[28%] h-[30rem] w-[44rem]", color: "rgba(255,255,255,0.035)", duration: 20, x: [0, 22, -28, 0], y: [0, -18, 12, 0] },
];

export default function PremiumDroneBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef<HTMLDivElement | null>(null);
  const grainStyle = useMemo(
    () => ({
      backgroundImage:
        "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.7'/%3E%3C/svg%3E\")",
    }),
    [],
  );

  useDroneScene(canvasRef, stateRef);

  return (
    <div
      ref={stateRef}
      className="premium-drone-bg fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
      style={
        {
          "--drone-bg-intensity": 0,
          "--drone-bg-sharpness": 0,
          "--drone-bg-breath": 0,
        } as React.CSSProperties
      }
    >
      <div className="premium-drone-bg__base" />
      <div className="premium-drone-bg__breath" />

      {glowOrbs.map((orb, index) => (
        <motion.div
          key={index}
          className={`premium-drone-bg__orb ${orb.className}`}
          style={{ background: `radial-gradient(circle, ${orb.color}, transparent 68%)` }}
          animate={{
            x: [...orb.x],
            y: [...orb.y],
            opacity: [0.42, 0.78, 0.5, 0.68, 0.42],
            scale: [1, 1.06, 0.96, 1.03, 1],
          }}
          transition={{ duration: orb.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="premium-drone-bg__webgl">
        <canvas ref={canvasRef} className="h-full w-full" />
      </div>

      <div className="premium-drone-bg__vignette" />
      <div className="premium-drone-bg__grain" style={grainStyle} />
    </div>
  );
}
