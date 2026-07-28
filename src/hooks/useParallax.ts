"use client";

import { useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

export function useParallax(distance = 14): { ref: React.RefObject<HTMLDivElement | null>; value: MotionValue<number> } {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  return { ref, value: useTransform(scrollYProgress, [0, 1], [distance, -distance]) };
}
