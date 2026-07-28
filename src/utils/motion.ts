import type { Transition, Variants } from "framer-motion";

export const motionEase = [0.22, 1, 0.36, 1] as const;
export const motionDurations = { fast: 0.18, medium: 0.32, slow: 0.6 } as const;
export const motionTransition: Transition = { duration: motionDurations.slow, ease: motionEase };
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.985, filter: "blur(7px)" },
  visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
};
