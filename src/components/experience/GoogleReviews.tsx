"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { useEffect, useRef } from "react";

import { brand } from "@/config/brand";

import { Reveal } from "@/components/animations/Reveal";
import styles from "./experience.module.css";

function AnimatedNumber({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const reduceMotion = useReducedMotion();
  const count = useMotionValue(0);
  const display = useTransform(count, (current) => `${decimals ? current.toFixed(decimals) : Math.round(current)}${suffix}`);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      count.set(value);
      return;
    }
    const controls = animate(count, value, { duration: 1.4, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [count, inView, reduceMotion, value]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

export function GoogleReviews() {
  return <section className={styles.reviews} id="reviews" aria-labelledby="reviews-heading">
    <div className={styles.experienceShell}>
      <Reveal className={styles.reviewsHeader}><div><p className={styles.eyebrow}>{brand.reviews.eyebrow}</p><h2 id="reviews-heading">{brand.reviews.title}<br /><em>{brand.reviews.emphasis}</em></h2><p className={styles.reviewsLead}>{brand.reviews.lead}</p></div><div className={styles.reviewStats} role="group" aria-label={`${brand.identity.name} review summary`}><div className={styles.reviewStat}><strong><AnimatedNumber value={brand.reviews.rating} decimals={1} /></strong><span><Star aria-hidden="true" size={13} fill="currentColor" />{brand.reviews.ratingLabel}</span></div><div className={styles.reviewStat}><strong><AnimatedNumber value={brand.reviews.reviewCount} suffix="+" /></strong><span>{brand.reviews.reviewCountLabel}</span></div></div></Reveal>
      <div className={styles.reviewCards}>{brand.reviews.highlights.map((review, index) => <Reveal delay={index * 0.06} key={review.quote}><blockquote className={styles.reviewCard}><div className={styles.reviewStars} role="img" aria-label={brand.reviews.starsLabel}>{[0, 1, 2, 3, 4].map((star) => <Star key={star} aria-hidden="true" size={14} fill="currentColor" />)}</div><p>&ldquo;{review.quote}&rdquo;</p><cite>{review.source}</cite></blockquote></Reveal>)}</div>
      <a className={styles.reviewsLink} href={brand.contact.mapsHref} target="_blank" rel="noreferrer">{brand.reviews.cta} <ArrowUpRight aria-hidden="true" size={15} /></a>
    </div>
  </section>;
}
