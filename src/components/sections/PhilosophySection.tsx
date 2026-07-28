import { Reveal } from "@/components/animations/Reveal";

import styles from "./brand-story.module.css";

export function PhilosophySection() {
  return (
    <section className={styles.philosophy} id="story" aria-labelledby="philosophy-heading">
      <div className={styles.sectionShell}>
        <Reveal className={styles.philosophyGrid}>
          <p className={styles.eyebrow}>Our philosophy</p>
          <div><h2 id="philosophy-heading">Good coffee asks<br /><em>for your attention.</em></h2><p className={styles.philosophyCopy}>We believe the best parts of a day are rarely hurried. That a ripe ingredient, a careful roast, and a room made for conversation can turn a routine into a ritual.</p><p className={styles.philosophyCopy}>Premium Cafe is a place for that kind of pause. Thoughtful in the details, generous in the welcome, and always grounded in the craft of making something well.</p></div>
        </Reveal>
      </div>
    </section>
  );
}
