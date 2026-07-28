"use client";

import { useReducedMotion } from "framer-motion";

export function useReveal() {
  return { reduceMotion: useReducedMotion() };
}
