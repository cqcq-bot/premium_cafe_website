"use client";

import { useRef, type HTMLAttributes, type ReactNode } from "react";
import styles from "./border-glow.module.css";

type BorderGlowProps = HTMLAttributes<HTMLDivElement> & { children: ReactNode };

export function BorderGlow({ children, className, ...props }: BorderGlowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
    element.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
  };
  return <div ref={ref} className={`${styles.glowCard} ${className ?? ""}`} onMouseMove={handleMouseMove} {...props}><div className={styles.glowBorder} aria-hidden="true" />{children}</div>;
}
