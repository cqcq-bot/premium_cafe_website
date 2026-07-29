"use client";

import Lenis from "@studio-freight/lenis";
import { useEffect, type PropsWithChildren } from "react";

export function SmoothScroll({ children }: PropsWithChildren) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Keep desktop wheel input fully native. Lenis' wheel interpolation adds
    // perceptible catch-up even with an aggressive lerp value.
    if (window.matchMedia("(pointer: fine)").matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
    });
    let frame = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      frame = window.requestAnimationFrame(raf);
    };

    frame = window.requestAnimationFrame(raf);
    return () => {
      window.cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return children;
}
