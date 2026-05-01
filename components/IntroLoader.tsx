"use client";

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import YoutoriIntro from './YoutoriIntro';

export default function IntroLoader({ onComplete }: { onComplete?: () => void }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  // we will remove the external video and default to canvas animation
  const [useCanvasPrimary] = useState(true);

  useEffect(() => {
    let timer: number | undefined;

    // safety timeout: hide intro after 4.5s
    timer = window.setTimeout(() => {
      // ensure we finish the intro after the timeout
      finish();
    }, 4500);

    // listen for the introComplete event from the canvas animation
    const onCompleteEvent = () => finish()
    window.addEventListener('introComplete', onCompleteEvent)

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('introComplete', onCompleteEvent)
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const finish = () => {
    if (fading) return;
    setFading(true);
    // fade animation time in ms must match motion transition below
    setTimeout(() => {
      setVisible(false);
      // intro completion is handled via the global 'introComplete' event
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
          {/* Primary intro: canvas animation (no /intro.mp4) */}
          <div className="absolute inset-0 w-full h-full">
            <YoutoriIntro />
          </div>
          {/* Visually hidden fallback text for a11y */}
          <span className="sr-only">Intro animation playing</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
