"use client";

import { useMotionValue, useSpring, type MotionValue } from "framer-motion";
import { useCallback } from "react";

type MouseTilt = { x: MotionValue<number>; y: MotionValue<number>; onMove: (event: React.PointerEvent<HTMLElement>) => void; onLeave: () => void };

export function useMouseTilt(maxX = 3, maxY = 5): MouseTilt {
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const x = useSpring(targetX, { stiffness: 65, damping: 24, mass: 0.7 });
  const y = useSpring(targetY, { stiffness: 65, damping: 24, mass: 0.7 });
  const onMove = useCallback((event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    targetX.set(((event.clientY - bounds.top) / bounds.height - 0.5) * maxX);
    targetY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * maxY);
  }, [maxX, maxY, targetX, targetY]);
  const onLeave = useCallback(() => { targetX.set(0); targetY.set(0); }, [targetX, targetY]);
  return { x, y, onMove, onLeave };
}
