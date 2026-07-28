"use client";

import { motion, useReducedMotion } from "framer-motion";

import { motionTransition } from "@/utils/motion";

export function MotionFade({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduceMotion = useReducedMotion();
  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0 }} whileInView={reduceMotion ? undefined : { opacity: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ ...motionTransition, delay }}>{children}</motion.div>;
}
