"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { brand } from "@/config/brand";
import styles from "./hero.module.css";

export function HeroButtons() {
  const reduceMotion = useReducedMotion();
  const interaction = reduceMotion ? undefined : { whileHover: { y: -2 }, whileTap: { scale: 0.975 } };
  return <div className={styles.actions}><motion.div {...interaction}><Link className={styles.primaryAction} href={brand.hero.actions.menuHref}>{brand.hero.actions.menu} <ArrowRight aria-hidden="true" size={17} /></Link></motion.div><motion.div {...interaction}><Link className={styles.secondaryAction} href={brand.hero.actions.visitHref}>{brand.hero.actions.visit}</Link></motion.div><motion.div {...interaction}><Link className={styles.tertiaryAction} href={brand.hero.actions.reserveHref}>{brand.hero.actions.reserve}</Link></motion.div></div>;
}
