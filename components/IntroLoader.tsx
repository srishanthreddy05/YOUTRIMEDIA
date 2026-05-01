"use client";

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function IntroLoader() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let timer: number | undefined;

    // safety timeout: hide intro after a fallback duration just in case
    timer = window.setTimeout(() => {
      finish();
    }, 8000);

    return () => {
      if (timer) clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const finish = () => {
    if (fading) return;
    setFading(true);
    // fade animation time in ms must match motion transition below
    setTimeout(() => {
      setVisible(false);
      window.dispatchEvent(new Event('introComplete'));
    }, 600);
  };

  const handleEnded = () => {
    finish();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: fading ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-50 bg-black flex items-center justify-center"
        >
          <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl mx-auto px-6 flex items-center justify-center">
            <video
              ref={videoRef}
              className="w-full h-auto object-contain drop-shadow-2xl"
              src="/introz.MOV"
              autoPlay
              muted
              playsInline
              onEnded={handleEnded}
            />
          </div>
          {/* Visually hidden fallback text for a11y */}
          <span className="sr-only">Intro animation playing</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
