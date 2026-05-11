"use client";

import { useCallback, useEffect, useState } from "react";
import IntroLoader from "./IntroLoader";

export default function IntroController() {
  const [showIntro, setShowIntro] = useState(false);

  const handleComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  useEffect(() => {
    const showTimer = window.setTimeout(() => setShowIntro(true), 120);

    const playHandler = () => setShowIntro(true);
    window.addEventListener("playIntro", playHandler);
    window.addEventListener("introComplete", handleComplete);

    return () => {
      window.clearTimeout(showTimer);
      window.removeEventListener("playIntro", playHandler);
      window.removeEventListener("introComplete", handleComplete);
    };
  }, [handleComplete]);

  return showIntro ? <IntroLoader /> : null;
}
