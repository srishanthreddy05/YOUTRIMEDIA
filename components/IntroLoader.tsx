"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, cubicBezier } from "framer-motion";

const INTRO_MS = 2600;

function YoutoriLogo() {
  const pathTransition = {
    duration: 0.72,
    ease: cubicBezier(0.16, 1, 0.3, 1),
  };

  return (
    <motion.div
      className="relative z-10 flex flex-col items-center"
      initial={{ opacity: 0, scale: 0.92, y: 12, filter: "blur(14px)" }}
      animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.6, ease: cubicBezier(0.16, 1, 0.3, 1) }}
    >
      <div className="absolute inset-0 -z-10 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.18),transparent_56%)] blur-2xl" />

      <motion.svg
        width="360"
        height="240"
        viewBox="0 0 360 240"
        fill="none"
        className="h-auto w-[min(56vw,360px)] overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <filter id="youtoriIntroGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="youtoriIntroSheen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#f5f7fa" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
        </defs>

        <motion.path
          d="M179 84 L222 55 L275 36 L222 87 L179 122 L136 87 L83 36 L136 55 Z"
          fill="url(#youtoriIntroSheen)"
          filter="url(#youtoriIntroGlow)"
          initial={{ opacity: 0, scale: 0.94, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ ...pathTransition, delay: 0.1 }}
        />

        <motion.path
          d="M94 70 C119 74 146 93 168 120 L177 186 L158 171 L140 126 C121 104 104 88 82 80 Z"
          fill="#ffffff"
          filter="url(#youtoriIntroGlow)"
          initial={{ opacity: 0, x: -14, y: 6, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          transition={{ ...pathTransition, delay: 0.18 }}
        />

        <motion.path
          d="M266 70 C241 74 214 93 192 120 L183 186 L202 171 L220 126 C239 104 256 88 278 80 Z"
          fill="#ffffff"
          filter="url(#youtoriIntroGlow)"
          initial={{ opacity: 0, x: 14, y: 6, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          transition={{ ...pathTransition, delay: 0.24 }}
        />

        <motion.path
          d="M171 126 L180 112 L189 126 L196 194 L180 209 L164 194 Z"
          fill="#ffffff"
          filter="url(#youtoriIntroGlow)"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...pathTransition, delay: 0.32 }}
        />

        <motion.path
          d="M179 84 L222 55 L275 36 L222 87 L179 122 L136 87 L83 36 L136 55 Z"
          fill="none"
          stroke="rgba(255,255,255,0.7)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1 10"
          initial={{ opacity: 0, pathLength: 0 }}
          animate={{ opacity: 1, pathLength: 1 }}
          transition={{ duration: 0.95, delay: 0.08, ease: cubicBezier(0.16, 1, 0.3, 1) }}
        />
      </motion.svg>
    </motion.div>
  );
}

export default function IntroLoader() {
  const finishTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const lockedRef = useRef(false);
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  const finish = () => {
    if (lockedRef.current) return;
    lockedRef.current = true;
    setExiting(true);

    exitTimerRef.current = window.setTimeout(() => {
      setVisible(false);
      window.dispatchEvent(new Event("introComplete"));
    }, 700);
  };

  useEffect(() => {
    finishTimerRef.current = window.setTimeout(finish, INTRO_MS + 450);

    return () => {
      if (finishTimerRef.current) window.clearTimeout(finishTimerRef.current);
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.section
          className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-hidden bg-black"
          initial={{ opacity: 1 }}
          animate={{ opacity: exiting ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_30%),radial-gradient(circle_at_top,rgba(137,170,204,0.08),transparent_26%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.03),transparent_36%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent_26%,transparent_74%,rgba(255,255,255,0.02))] opacity-70" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_24%,rgba(0,0,0,0.78)_82%)]" />

          <motion.div
            className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: [0.12, 0.3, 0.12], scale: [0.78, 1, 0.82] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
          />

          <AnimatePresence>{visible && <YoutoriLogo />}</AnimatePresence>

          <motion.button
            type="button"
            onClick={finish}
            className="absolute right-5 top-5 z-20 rounded-full border border-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.24em] text-white/55 transition hover:border-white/25 hover:text-white sm:right-8 sm:top-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.5 }}
          >
            Skip
          </motion.button>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
