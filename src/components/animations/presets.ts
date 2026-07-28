import { motionDurations, motionEase } from "@/utils/motion";

export const motionPresets = {
  fadeIn: { initial: { opacity: 0 }, animate: { opacity: 1 } },
  riseIn: { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } },
  scaleIn: { initial: { opacity: 0, scale: 0.98 }, animate: { opacity: 1, scale: 1 } },
} as const;

export const motionTransition = { ease: motionEase, duration: motionDurations.slow } as const;
