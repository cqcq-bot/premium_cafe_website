"use client";

import { motion, type HTMLMotionProps, useReducedMotion } from "framer-motion";

import { motionDurations, motionEase } from "@/utils/motion";

export function MotionHover({ children, className, ...props }: HTMLMotionProps<"div">) {
  const reduceMotion = useReducedMotion();
  return <motion.div className={className} whileHover={reduceMotion ? undefined : { y: -3 }} transition={{ duration: motionDurations.fast, ease: motionEase }} {...props}>{children}</motion.div>;
}
