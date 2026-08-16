"use client";

import Lenis from "lenis";
import { useEffect, type PropsWithChildren } from "react";

export function SmoothScroll({ children }: PropsWithChildren) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.075,
    });

    const handleAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href^='#']");
      if (!link || link.target === "_blank") return;

      const target = document.querySelector<HTMLElement>(link.hash);
      if (!target) return;

      event.preventDefault();
      const scrollMarginTop = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      window.history.pushState(null, "", link.hash);
      lenis.scrollTo(target, { offset: -scrollMarginTop });
    };

    document.addEventListener("click", handleAnchorClick);
    let frame = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      frame = window.requestAnimationFrame(raf);
    };

    frame = window.requestAnimationFrame(raf);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("click", handleAnchorClick);
      lenis.destroy();
    };
  }, []);

  return children;
}
