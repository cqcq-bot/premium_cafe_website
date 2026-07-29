import { Reveal } from "@/components/animations/Reveal";
import { brand } from "@/config/brand";

import styles from "./brand-story.module.css";

export function PhilosophySection() {
  return (
    <section className={styles.philosophy} id="about" aria-labelledby="philosophy-heading">
      <div className={styles.sectionShell}>
        <Reveal className={styles.philosophyGrid}>
          <p className={styles.eyebrow}>{brand.about.eyebrow}</p>
          <div><h2 id="philosophy-heading">{brand.about.title}<br /><em>{brand.about.emphasis}</em></h2>{brand.about.paragraphs.map((paragraph) => <p className={styles.philosophyCopy} key={paragraph}>{paragraph}</p>)}</div>
        </Reveal>
      </div>
    </section>
  );
}
