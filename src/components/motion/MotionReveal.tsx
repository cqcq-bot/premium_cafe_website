"use client";

import { motion } from "framer-motion";

import { useReveal } from "@/hooks/useReveal";
import { motionTransition, revealVariants } from "@/utils/motion";

export function MotionReveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { reduceMotion } = useReveal();
  return <motion.div className={className} variants={revealVariants} initial={reduceMotion ? false : "hidden"} whileInView={reduceMotion ? undefined : "visible"} viewport={{ once: true, amount: 0.2 }} transition={{ ...motionTransition, delay }}>{children}</motion.div>;
}
