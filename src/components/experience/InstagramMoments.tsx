import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { instagramMoments } from "@/constants/customer-experience";
import { Reveal } from "@/components/animations/Reveal";
import { MotionParallax } from "@/components/motion";
import styles from "./experience.module.css";

export function InstagramMoments() {
  return <section className={styles.instagram} aria-labelledby="instagram-heading"><div className={styles.experienceShell}><Reveal className={styles.instagramHeader}><p className={styles.eyebrow}>From the journal</p><h2 id="instagram-heading">A little more<br /><em>of the everyday.</em></h2><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Follow along <ArrowUpRight aria-hidden="true" size={15} /></a></Reveal><div className={styles.instagramGrid}>{instagramMoments.map((moment, index) => <Reveal key={moment.label} delay={index * 0.05}><a className={styles.instagramImage} href="https://www.instagram.com/" target="_blank" rel="noreferrer"><MotionParallax className={styles.imageParallax} distance={10}><Image src={moment.image} alt={moment.alt} fill sizes="(max-width: 768px) 44vw, 20vw" /></MotionParallax><span>{moment.label}</span></a></Reveal>)}</div></div></section>;
}
