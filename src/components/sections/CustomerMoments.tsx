import Image from "next/image";

import { customerMoments } from "@/constants/brand-story";

import { Reveal } from "@/components/animations/Reveal";
import { MotionParallax } from "@/components/motion";
import styles from "./brand-story.module.css";

export function CustomerMoments() {
  return (
    <section className={styles.moments} id="visit" aria-labelledby="moments-heading">
      <div className={styles.sectionShell}>
        <Reveal className={styles.momentsHeader}><p className={styles.eyebrow}>Customer moments</p><h2 id="moments-heading">Make a little<br /><em>time for yourself.</em></h2></Reveal>
        <div className={styles.momentGrid}>
          {customerMoments.map((moment, index) => <Reveal delay={index * 0.05} key={moment.label}><figure className={`${styles.moment} ${styles[`moment${index + 1}`]}`}><MotionParallax className={styles.imageParallax} distance={10}><Image src={moment.image} alt={moment.alt} fill sizes="(max-width: 768px) 88vw, 35vw" /></MotionParallax><figcaption>{moment.label}</figcaption></figure></Reveal>)}
        </div>
      </div>
    </section>
  );
}
