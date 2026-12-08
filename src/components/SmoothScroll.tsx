"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { registerLenis } from "@/lib/lenis";

export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      anchors: true,
      autoRaf: true,
      respectReducedMotion: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
    });

    registerLenis(lenis);

    if (document.documentElement.classList.contains("is-loading")) {
      lenis.stop();
    }

    return () => {
      registerLenis(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
