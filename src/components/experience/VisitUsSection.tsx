import { Reveal } from "@/components/animations/Reveal";
import styles from "./experience.module.css";

export function VisitUsSection() {
  return (
    <section className={styles.visit} id="visit-us" aria-labelledby="visit-heading">
      <div className={styles.experienceShell}>
        <Reveal className={styles.visitGrid}>
          <div><p className={styles.eyebrow}>Visit us</p><h2 id="visit-heading">Come as you<br /><em>are.</em></h2></div>
          <div className={styles.visitDetails}><div><p className={styles.detailLabel}>Find us</p><p>18 Orchard Lane<br />Kuala Lumpur 50450</p><a href="tel:+60321811234">+60 3 2181 1234</a></div><div><p className={styles.detailLabel}>Hours</p><p>Monday - Friday<br />8:00 am - 8:00 pm</p><p>Saturday - Sunday<br />9:00 am - 9:00 pm</p></div><div className={styles.mapPlaceholder} role="img" aria-label="Map placeholder for 18 Orchard Lane"><span>18 Orchard Lane</span><i aria-hidden="true" /></div></div>
        </Reveal>
      </div>
    </section>
  );
}
