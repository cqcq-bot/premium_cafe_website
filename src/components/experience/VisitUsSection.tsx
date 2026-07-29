import { Car, Clock, MapPinned, Phone } from "lucide-react";

import { brand } from "@/config/brand";

import { Reveal } from "@/components/animations/Reveal";
import styles from "./experience.module.css";

export function VisitUsSection() {
  return (
    <section className={styles.visit} id="visit-us" aria-labelledby="visit-heading">
      <div className={styles.experienceShell}>
        <Reveal className={styles.visitGrid}>
          <div><p className={styles.eyebrow}>{brand.visit.eyebrow}</p><h2 id="visit-heading">{brand.visit.title}<br /><em>{brand.visit.emphasis}</em></h2><p className={styles.visitLead}>{brand.visit.lead}</p></div>
          <div className={styles.visitDetails}>
            <div><p className={styles.detailLabel}><MapPinned aria-hidden="true" size={14} />{brand.visit.findLabel}</p><p>{brand.contact.addressLines.map((line) => <span key={line}>{line}<br /></span>)}</p></div>
            <div><p className={styles.detailLabel}><Clock aria-hidden="true" size={14} />{brand.visit.hoursLabel}</p><p>{brand.contact.openingHours.display}</p><a href={brand.contact.phoneHref}><Phone aria-hidden="true" size={14} />{brand.contact.phoneDisplay}</a></div>
            <div className={styles.mapEmbed}><iframe title={brand.visit.mapTitle} src={brand.contact.mapEmbedSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
            <div className={styles.parkingNote}><Car aria-hidden="true" size={16} /><p><strong>{brand.contact.parking.title}</strong><br />{brand.contact.parking.copy}</p></div>
            <nav className={styles.contactActions} id="contact" aria-label={`${brand.visit.contactLabel} ${brand.identity.name}`}><p className={styles.contactLabel}>{brand.visit.contactLabel}</p><a className={styles.contactButton} href={brand.contact.mapsHref} target="_blank" rel="noreferrer"><MapPinned aria-hidden="true" size={16} />{brand.visit.directionsLabel}</a><a className={styles.contactButton} href={brand.contact.phoneHref}><Phone aria-hidden="true" size={16} />{brand.visit.callLabel}</a></nav>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
