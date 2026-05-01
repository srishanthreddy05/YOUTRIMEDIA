"use client";

import { useEffect, useState } from 'react';
import IntroLoader from './IntroLoader';

export default function IntroController() {
  const [showIntro, setShowIntro] = useState(false);
  const key = 'introPlayed';

  useEffect(() => {
    try {
      const played = window.localStorage.getItem(key);
      const params = new URLSearchParams(window.location.search);
      const force = params.get('intro') === '1' || params.get('intro') === 'true';

      if (!played || force) {
        // small delay to avoid blocking synchronous paint
        setTimeout(() => setShowIntro(true), 120);
      }
    } catch (e) {
      // If localStorage is unavailable, still show intro once
      setShowIntro(true);
    }
    const playHandler = () => setShowIntro(true);
    const completeHandler = () => handleComplete();
    window.addEventListener('playIntro', playHandler);
    window.addEventListener('introComplete', completeHandler);

    return () => {
      window.removeEventListener('playIntro', playHandler);
      window.removeEventListener('introComplete', completeHandler);
    };
  }, []);

  const handleComplete = () => {
    try {
      window.localStorage.setItem(key, '1');
    } catch (e) {
      // ignore
    }
    setShowIntro(false);
  };

  return showIntro ? <IntroLoader onComplete={handleComplete} /> : null;
}
