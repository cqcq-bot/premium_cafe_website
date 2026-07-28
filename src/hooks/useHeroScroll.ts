"use client";

import { useScroll, useTransform, type MotionValue } from "framer-motion";
import type { RefObject } from "react";

type HeroScroll = { scrollProgress: MotionValue<number>; contentY: MotionValue<number>; contentOpacity: MotionValue<number> };

export function useHeroScroll(ref: RefObject<HTMLElement | null>): HeroScroll {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  return { scrollProgress: scrollYProgress, contentY: useTransform(scrollYProgress, [0, 0.8], [0, -72]), contentOpacity: useTransform(scrollYProgress, [0, 0.72], [1, 0]) };
}
