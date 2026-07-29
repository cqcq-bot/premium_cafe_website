import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { brand } from "@/config/brand";

import { Reveal } from "@/components/animations/Reveal";
import { MotionParallax } from "@/components/motion";
import styles from "./experience.module.css";

export function InstagramMoments() {
  return <section className={styles.instagram} id="instagram" aria-labelledby="instagram-heading"><div className={styles.experienceShell}><Reveal className={styles.instagramHeader}><div><p className={styles.eyebrow}>{brand.instagram.eyebrow}</p><h2 id="instagram-heading">{brand.instagram.title}<br /><em>{brand.instagram.emphasis}</em></h2></div><a href={brand.contact.instagramHref} target="_blank" rel="noreferrer">{brand.instagram.cta} <ArrowUpRight aria-hidden="true" size={15} /></a></Reveal><div className={styles.instagramGrid}>{brand.instagram.images.map((moment, index) => <Reveal key={moment.label} delay={index * 0.05}><a className={styles.instagramImage} href={brand.contact.instagramHref} target="_blank" rel="noreferrer"><MotionParallax className={styles.imageParallax} distance={10}><Image src={moment.src} alt={moment.alt} fill sizes="(max-width: 768px) 44vw, 20vw" loading="lazy" /></MotionParallax><span>{moment.label}</span></a></Reveal>)}</div></div></section>;
}
