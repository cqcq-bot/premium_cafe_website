import Image from "next/image";
import { motion, type MotionValue, useReducedMotion, useTransform } from "framer-motion";
import { memo } from "react";

import { useMouseParallax } from "@/hooks/useMouseParallax";
import { brand } from "@/config/brand";

import styles from "./hero.module.css";

type HeroCoffeeProps = { scrollProgress: MotionValue<number> };

export const HeroCoffee = memo(function HeroCoffee({ scrollProgress }: HeroCoffeeProps) {
  const reduceMotion = useReducedMotion();
  const { x, y, onEnter, onMove, onLeave } = useMouseParallax(8, 8);
  const rotate = useTransform(scrollProgress, [0, 0.8], [0, 0.5]);
  const scale = useTransform(scrollProgress, [0, 0.8], [1, 1.04]);

  return (
    <motion.div className={styles.coffeeCanvas} onPointerEnter={reduceMotion ? undefined : onEnter} onPointerMove={reduceMotion ? undefined : onMove} onPointerLeave={reduceMotion ? undefined : onLeave} style={reduceMotion ? undefined : { x, y, scale, rotate }}>
      <motion.div className={styles.coffeeImageWrap} animate={reduceMotion ? undefined : { y: [0, -4, 0] }} transition={{ duration: 6.5, ease: [0.22, 1, 0.36, 1], repeat: Infinity }}><Image className={styles.coffeeImage} src={brand.hero.images[0].src} alt={brand.hero.images[0].alt} fill sizes="(max-width: 768px) 76vw, 44vw" quality={85} priority /></motion.div>
    </motion.div>
  );
});
