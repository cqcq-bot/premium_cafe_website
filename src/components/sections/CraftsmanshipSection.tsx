import { brand } from "@/config/brand";

import { Reveal } from "@/components/animations/Reveal";
import styles from "./brand-story.module.css";

export function CraftsmanshipSection() {
  return (
    <section className={styles.craftsmanship} aria-labelledby="craftsmanship-heading">
      <div className={styles.sectionShell}>
        <Reveal className={styles.craftHeader}><div><p className={styles.eyebrow}>{brand.craftsmanship.eyebrow}</p><h2 id="craftsmanship-heading">{brand.craftsmanship.title}<br /><em>{brand.craftsmanship.emphasis}</em></h2></div><p className={styles.craftLead}>{brand.craftsmanship.lead}</p></Reveal>
        <div className={styles.craftTimeline}>
          {brand.craftsmanship.steps.map((step, index) => <Reveal delay={index * 0.06} key={step.number}><div className={styles.craftStep}><span className={styles.stepNumber}>{step.number}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div>{index < brand.craftsmanship.steps.length - 1 && <span className={styles.stepLine} aria-hidden="true" />}</div></Reveal>)}
        </div>
      </div>
    </section>
  );
}
