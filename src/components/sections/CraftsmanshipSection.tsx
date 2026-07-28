import { craftSteps } from "@/constants/brand-story";

import { Reveal } from "@/components/animations/Reveal";
import styles from "./brand-story.module.css";

export function CraftsmanshipSection() {
  return (
    <section className={styles.craftsmanship} aria-labelledby="craftsmanship-heading">
      <div className={styles.sectionShell}>
        <Reveal className={styles.craftHeader}><div><p className={styles.eyebrow}>Coffee craftsmanship</p><h2 id="craftsmanship-heading">From origin<br /><em>to the last sip.</em></h2></div><p className={styles.craftLead}>Nothing is left to chance. Every step is an invitation to taste the difference care makes.</p></Reveal>
        <div className={styles.craftTimeline}>
          {craftSteps.map((step, index) => <Reveal delay={index * 0.06} key={step.number}><div className={styles.craftStep}><span className={styles.stepNumber}>{step.number}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div>{index < craftSteps.length - 1 && <span className={styles.stepLine} aria-hidden="true" />}</div></Reveal>)}
        </div>
      </div>
    </section>
  );
}
