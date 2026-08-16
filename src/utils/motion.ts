import type { Transition, Variants } from "framer-motion";

export const motionEase = [0.22, 1, 0.36, 1] as const;
export const motionEaseSoft = [0.16, 1, 0.3, 1] as const;
export const motionDurations = { instant: 0.12, fast: 0.18, medium: 0.32, slow: 0.6 } as const;
export const motionTransition: Transition = { duration: motionDurations.slow, ease: motionEase };
export const pressTransition: Transition = { duration: motionDurations.fast, ease: motionEaseSoft };
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};
