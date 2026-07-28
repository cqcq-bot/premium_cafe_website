"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

import { faqItems } from "@/constants/customer-experience";
import { Reveal } from "@/components/animations/Reveal";
import styles from "./experience.module.css";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className={styles.faq} id="faq" aria-labelledby="faq-heading">
      <div className={styles.experienceShell}>
        <Reveal className={styles.faqGrid}>
          <div><p className={styles.eyebrow}>A few questions</p><h2 id="faq-heading">Before you<br /><em>arrive.</em></h2></div>
          <div className={styles.faqList}>
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              const buttonId = `faq-question-${index}`;
              const answerId = `faq-answer-${index}`;
              return <div className={styles.faqItem} key={item.question}><h3><button id={buttonId} type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => setOpenIndex(isOpen ? null : index)}>{item.question}{isOpen ? <Minus aria-hidden="true" size={18} /> : <Plus aria-hidden="true" size={18} />}</button></h3><div className={styles.faqAnswer} id={answerId} aria-hidden={!isOpen} aria-labelledby={buttonId} data-open={isOpen}><p>{item.answer}</p></div></div>;
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
