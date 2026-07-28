"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMouseTilt } from "@/hooks/useMouseTilt";

export function MotionMagnetic({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  const { x, y, onMove, onLeave } = useMouseTilt(2, 3);
  return <motion.div className={className} onPointerMove={reduceMotion ? undefined : onMove} onPointerLeave={reduceMotion ? undefined : onLeave} style={reduceMotion ? undefined : { rotateX: x, rotateY: y, transformPerspective: 900 }}>{children}</motion.div>;
}
