"use client";

import { useMotionValue, useSpring, type MotionValue } from "framer-motion";
import { useCallback, useRef } from "react";

type MouseParallax = { x: MotionValue<number>; y: MotionValue<number>; onEnter: (event: React.PointerEvent<HTMLElement>) => void; onMove: (event: React.PointerEvent<HTMLElement>) => void; onLeave: () => void };

export function useMouseParallax(maxX = 0.2, maxY = 0.2): MouseParallax {
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const x = useSpring(targetX, { stiffness: 42, damping: 26, mass: 1.1 });
  const y = useSpring(targetY, { stiffness: 42, damping: 26, mass: 1.1 });
  const bounds = useRef<DOMRect | null>(null);
  const onEnter = useCallback((event: React.PointerEvent<HTMLElement>) => { bounds.current = event.currentTarget.getBoundingClientRect(); }, []);
  const onMove = useCallback((event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const rect = bounds.current ?? event.currentTarget.getBoundingClientRect();
    targetX.set(((event.clientX - rect.left) / rect.width - 0.5) * maxX);
    targetY.set(((event.clientY - rect.top) / rect.height - 0.5) * maxY);
  }, [maxX, maxY, targetX, targetY]);
  const onLeave = useCallback(() => { bounds.current = null; targetX.set(0); targetY.set(0); }, [targetX, targetY]);
  return { x, y, onEnter, onMove, onLeave };
}
