import Image from "next/image";

import { signatureDrinks } from "@/constants/brand-story";

import { Reveal } from "@/components/animations/Reveal";
import { MotionHover, MotionParallax } from "@/components/motion";
import styles from "./brand-story.module.css";

export function SignatureCollection() {
  return (
    <section className={styles.collection} id="menu" aria-labelledby="collection-heading">
      <div className={styles.sectionShell}>
        <Reveal className={styles.sectionIntro}>
          <p className={styles.eyebrow}>Signature collection</p>
          <h2 id="collection-heading">A few things<br /><em>worth lingering over.</em></h2>
          <p className={styles.introCopy}>A small selection of our daily rituals. Made slowly, served without rush.</p>
        </Reveal>
        <div className={styles.drinkGrid}>
          {signatureDrinks.map((drink, index) => (
            <Reveal delay={index * 0.06} key={drink.name}>
              <MotionHover><article className={styles.drinkCard}>
                <div className={styles.drinkImage}><MotionParallax className={styles.imageParallax} distance={9}><Image src={drink.image} alt={drink.imageAlt} fill sizes="(max-width: 768px) 88vw, 23vw" /></MotionParallax></div>
                <div className={styles.cardMeta}><div><h3>{drink.name}</h3><p>{drink.description}</p></div><span>{drink.price}</span></div>
              </article></MotionHover>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
