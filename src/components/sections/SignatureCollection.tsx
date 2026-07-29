import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { brand } from "@/config/brand";

import { Reveal } from "@/components/animations/Reveal";
import { MotionHover, MotionParallax } from "@/components/motion";
import styles from "./brand-story.module.css";

export function SignatureCollection() {
  return (
    <section className={styles.collection} id="signature-menu" aria-labelledby="collection-heading">
      <div className={styles.sectionShell}>
        <Reveal className={styles.sectionIntro}>
          <p className={styles.eyebrow}>{brand.signatureMenu.eyebrow}</p>
          <h2 id="collection-heading">{brand.signatureMenu.title}<br /><em>{brand.signatureMenu.emphasis}</em></h2>
          <p className={styles.introCopy}>{brand.signatureMenu.intro}</p>
        </Reveal>
        <div className={styles.drinkGrid}>
          {brand.signatureMenu.items.map((drink, index) => (
            <Reveal delay={index * 0.06} key={drink.name}>
              <MotionHover><article className={styles.drinkCard}>
                <div className={styles.drinkImage}><MotionParallax className={styles.imageParallax} distance={9}><Image src={drink.image} alt={drink.imageAlt} fill sizes="(max-width: 768px) 88vw, 23vw" /></MotionParallax></div>
                <div className={styles.cardMeta}><div><h3>{drink.name}</h3><p>{drink.description}</p></div><span>{drink.price}</span></div>
              </article></MotionHover>
            </Reveal>
          ))}
        </div>
        <Link className={styles.collectionLink} href="#experience-menu">{brand.signatureMenu.fullMenuLabel}<ArrowUpRight aria-hidden="true" size={16} /></Link>
      </div>
    </section>
  );
}
