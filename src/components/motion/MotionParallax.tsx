"use client";

import { motion } from "framer-motion";

import { useParallax } from "@/hooks/useParallax";
import { useReveal } from "@/hooks/useReveal";

export function MotionParallax({ children, className, distance = 14 }: { children: React.ReactNode; className?: string; distance?: number }) {
  const { ref, value } = useParallax(distance);
  const { reduceMotion } = useReveal();
  return <motion.div ref={ref} className={className} style={reduceMotion ? undefined : { y: value }}>{children}</motion.div>;
}
