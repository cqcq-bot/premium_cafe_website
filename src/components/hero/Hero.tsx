"use client";

import { useRef } from "react";

import { brand } from "@/config/brand";
import { useHeroScroll } from "@/hooks/useHeroScroll";

import { HeroBackground } from "./HeroBackground";
import { HeroContent } from "./HeroContent";
import { HeroCoffee } from "./HeroCoffee";
import { InfoCard } from "./InfoCard";
import { ScrollIndicator } from "./ScrollIndicator";
import styles from "./hero.module.css";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { contentY, contentOpacity, scrollProgress } = useHeroScroll(heroRef);

  return (
    <section className={styles.hero} id="home" data-loading-hero ref={heroRef} aria-labelledby="hero-heading">
      <HeroBackground />
      <div className={styles.heroInner}>
        <HeroContent y={contentY} opacity={contentOpacity} />
        <div className={styles.coffeeStage} role="img" aria-label={brand.hero.coffeeStageLabel}><HeroCoffee scrollProgress={scrollProgress} /></div>
      </div>
      <InfoCard />
      <ScrollIndicator />
      <div className={styles.heroEnd} id="hero-end" />
    </section>
  );
}
