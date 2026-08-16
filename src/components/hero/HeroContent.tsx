import { motion, type MotionValue, useReducedMotion } from "framer-motion";

import { brand } from "@/config/brand";
import { motionTransition } from "@/utils/motion";
import { TextReveal3D } from "@/components/effects/TextReveal3D";

import styles from "./hero.module.css";
import { HeroButtons } from "./HeroButtons";
import { ReviewCard } from "./ReviewCard";

type HeroContentProps = { y: MotionValue<number>; opacity: MotionValue<number> };

export function HeroContent({ y, opacity }: HeroContentProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div className={styles.content} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} transition={motionTransition} style={reduceMotion ? undefined : { y, opacity }}>
      <p className={styles.eyebrow}>{brand.hero.eyebrow}</p>
      <h1 id="hero-heading"><TextReveal3D text={brand.hero.title} /><br /><em><TextReveal3D text={brand.hero.emphasis} delay={0.22} /></em></h1>
      <p className={styles.subheadline}>{brand.hero.description}</p>
      <HeroButtons />
      <ReviewCard />
    </motion.div>
  );
}
