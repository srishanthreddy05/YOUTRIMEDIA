"use client";

import { useEffect, useState } from "react";

function FadeIn({
  children,
  delay = 0,
  duration = 1000,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), delay);
    return () => window.clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-opacity ${visible ? "opacity-100" : "opacity-0"} ${className}`}
      style={{ transitionDuration: `${duration}ms` }}
    >
      {children}
    </div>
  );
}

function AnimatedHeading({ text, initialDelay = 200 }: { text: string; initialDelay?: number }) {
  const [visible, setVisible] = useState(false);
  const charDelay = 30;
  const lines = text.split("\n");

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), initialDelay);
    return () => window.clearTimeout(timer);
  }, [initialDelay]);

  return (
    <h1
      className="mb-4 text-4xl font-normal leading-[0.95] text-white md:text-5xl lg:text-6xl xl:text-7xl"
      style={{ letterSpacing: "-0.04em" }}
    >
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} className="block">
          {line.split("").map((char, charIndex) => {
            const delay = lineIndex * line.length * charDelay + charIndex * charDelay;

            return (
              <span
                key={`${lineIndex}-${charIndex}`}
                className="inline-block transition-[opacity,transform]"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateX(0)" : "translateX(-18px)",
                  transitionDuration: "500ms",
                  transitionDelay: `${delay}ms`,
                }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}

function RisingDrone() {
  return (
    <div className="pointer-events-none absolute right-[7%] top-[33%] z-[2] hidden translate-y-24 opacity-0 will-change-transform xl:block hero-drone-rise">
      <svg width="230" height="136" viewBox="0 0 270 160" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="droneBody" cx="50%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#5f6871" />
            <stop offset="100%" stopColor="#101214" />
          </radialGradient>
          <linearGradient id="droneArm" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#121417" />
            <stop offset="0.5" stopColor="#596675" />
            <stop offset="1" stopColor="#121417" />
          </linearGradient>
          <filter id="softBlueGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g className="hero-drone-hover">
          <line x1="116" y1="75" x2="48" y2="42" stroke="url(#droneArm)" strokeWidth="8" strokeLinecap="round" />
          <line x1="154" y1="75" x2="222" y2="42" stroke="url(#droneArm)" strokeWidth="8" strokeLinecap="round" />
          <line x1="116" y1="84" x2="50" y2="120" stroke="url(#droneArm)" strokeWidth="8" strokeLinecap="round" />
          <line x1="154" y1="84" x2="220" y2="120" stroke="url(#droneArm)" strokeWidth="8" strokeLinecap="round" />

          {[{ x: 48, y: 42 }, { x: 222, y: 42 }, { x: 50, y: 120 }, { x: 220, y: 120 }].map((hub) => (
            <g key={`${hub.x}-${hub.y}`}>
              <ellipse className="hero-propeller" cx={hub.x} cy={hub.y} rx="31" ry="4" fill="rgba(137,170,204,0.16)" />
              <ellipse className="hero-propeller-alt" cx={hub.x} cy={hub.y} rx="4" ry="31" fill="rgba(255,255,255,0.09)" />
              <circle cx={hub.x} cy={hub.y} r="12" fill="#151719" stroke="rgba(255,255,255,0.18)" />
              <circle cx={hub.x} cy={hub.y} r="3" fill="#89AACC" filter="url(#softBlueGlow)" />
            </g>
          ))}

          <ellipse cx="135" cy="80" rx="39" ry="24" fill="url(#droneBody)" stroke="rgba(255,255,255,0.14)" />
          <rect x="109" y="72" width="52" height="18" rx="9" fill="#0b0c0d" stroke="rgba(255,255,255,0.1)" />
          <circle cx="135" cy="103" r="10" fill="#0b0d10" stroke="rgba(137,170,204,0.35)" />
          <circle cx="135" cy="103" r="4" fill="#89AACC" opacity="0.8" filter="url(#softBlueGlow)" />
        </g>
      </svg>
    </div>
  );
}

export default function Hero() {
  const links = [
    { label: "Services", href: "#book" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#footer" },
  ];

  return (
    <section id="home" className="relative h-screen min-h-[680px] w-full overflow-hidden bg-black text-white">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/background.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      <RisingDrone />

      <div className="relative z-10 flex h-full min-h-[680px] flex-col">
        <div className="px-6 pt-6 md:px-12 lg:px-16">
          <nav className="liquid-glass flex items-center justify-between rounded-xl px-4 py-2">
            <a href="#home" className="text-2xl font-semibold tracking-tight text-white">
              YOUTORI
            </a>

            <div className="hidden items-center gap-8 md:flex">
              {links.map((link) => (
                <a key={link.label} href={link.href} className="text-sm text-white transition-colors hover:text-gray-300">
                  {link.label}
                </a>
              ))}
            </div>

            <a href="#footer" className="rounded-lg bg-white px-6 py-2 text-sm font-medium text-black transition-colors hover:bg-gray-100">
              Book Now
            </a>
          </nav>
        </div>

        <div className="flex flex-1 flex-col justify-end gap-8 px-6 pb-12 md:px-12 lg:grid lg:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.92fr)] lg:items-end lg:px-16 lg:pb-16">
          <div>
            <AnimatedHeading text={"Shaping tomorrow\nwith vision and action."} />

            <FadeIn delay={800} duration={1000}>
              <p className="mb-5 max-w-xl text-base text-gray-300 md:text-lg">
                We back visionaries and craft ventures that define what comes next.
              </p>
            </FadeIn>

            <FadeIn delay={1200} duration={1000}>
              <div className="flex flex-wrap gap-4">
                <a href="#footer" className="rounded-lg bg-white px-8 py-3 font-medium text-black transition-colors hover:bg-gray-100">
                  Start a Chat
                </a>
                <a
                  href="#portfolio"
                  className="liquid-glass rounded-lg border border-white/20 px-8 py-3 font-medium text-white transition-colors hover:bg-white hover:text-black"
                >
                  Explore Now
                </a>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={1400} duration={1000} className="flex items-end justify-start lg:justify-end">
            <div className="liquid-glass max-w-full rounded-xl border border-white/20 px-6 py-3">
              <p className="text-lg font-light text-white md:text-xl lg:text-2xl">Investing. Building. Advisory.</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
