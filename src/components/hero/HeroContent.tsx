import { motion, type MotionValue } from "framer-motion";

import { motionTransition } from "@/utils/motion";

import styles from "./hero.module.css";
import { HeroButtons } from "./HeroButtons";
import { ReviewCard } from "./ReviewCard";

type HeroContentProps = { y: MotionValue<number>; opacity: MotionValue<number> };

export function HeroContent({ y, opacity }: HeroContentProps) {
  return (
    <motion.div className={styles.content} initial={{ filter: "blur(7px)" }} animate={{ filter: "blur(0px)" }} transition={motionTransition} style={{ y, opacity }}>
      <p className={styles.eyebrow}>CQ Studio</p>
      <h1 id="hero-heading">Crafted for<br /><em>Coffee Lovers</em></h1>
      <p className={styles.subheadline}>Premium beans, rich flavors, and cozy moments.<br />Experience coffee the way it should be.</p>
      <HeroButtons />
      <ReviewCard />
    </motion.div>
  );
}
