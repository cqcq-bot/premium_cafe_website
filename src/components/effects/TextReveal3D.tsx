"use client";

import { useEffect, useMemo, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import styles from "./text-reveal-3d.module.css";

type TextReveal3DProps = { text: string; as?: "span" | "h1" | "h2" | "h3"; className?: string; delay?: number; stagger?: number };

export function TextReveal3D({ text, as = "span", className, delay = 0, stagger = 0.09 }: TextReveal3DProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const words = useMemo(() => text.split(" "), [text]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || reduceMotion) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    import("gsap").then(({ default: gsap }) => {
      if (cancelled || !node) return;
      const wordElements = node.querySelectorAll<HTMLSpanElement>(`.${styles.word}`);
      const context = gsap.context(() => {
        gsap.set(wordElements, { opacity: 0, rotateX: -80, y: "0.55em", transformOrigin: "50% 100%" });
        const observer = new IntersectionObserver((entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          gsap.to(wordElements, { opacity: 1, rotateX: 0, y: "0em", duration: 0.8, ease: "power3.out", stagger, delay });
          observer.disconnect();
        }, { threshold: 0.4 });
        observer.observe(node);
        cleanup = () => observer.disconnect();
      }, node);
      const observerCleanup = cleanup;
      cleanup = () => { observerCleanup?.(); context.revert(); };
    });
    return () => { cancelled = true; cleanup?.(); };
  }, [delay, reduceMotion, stagger]);

  const Tag = as;
  return <Tag ref={containerRef as never} className={`${styles.reveal} ${className ?? ""}`}>{words.map((word, index) => <span className={styles.wordWrap} key={`${word}-${index}`}><span className={styles.word}>{word}</span>{index < words.length - 1 ? " " : ""}</span>)}</Tag>;
}
