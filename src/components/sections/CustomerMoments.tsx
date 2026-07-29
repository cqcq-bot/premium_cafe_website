"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { brand } from "@/config/brand";

import { Reveal } from "@/components/animations/Reveal";
import { MotionParallax } from "@/components/motion";
import styles from "./brand-story.module.css";

const focusableSelector = "button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled])";

export function CustomerMoments() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const focusCloseOnOpenRef = useRef(false);
  const activeMoment = activeIndex === null ? null : brand.gallery.images[activeIndex];

  const openLightbox = useCallback((index: number) => {
    lastFocusedRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    focusCloseOnOpenRef.current = true;
    setActiveIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    focusCloseOnOpenRef.current = false;
    setActiveIndex(null);
    window.requestAnimationFrame(() => lastFocusedRef.current?.focus());
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    if (focusCloseOnOpenRef.current) {
      closeButtonRef.current?.focus();
      focusCloseOnOpenRef.current = false;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
        return;
      }

      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const direction = event.key === "ArrowLeft" ? -1 : 1;
        setActiveIndex((current) => current === null ? null : (current + direction + brand.gallery.images.length) % brand.gallery.images.length);
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(focusableSelector);
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeLightbox]);

  return <>
    <section className={styles.moments} id="gallery" aria-labelledby="moments-heading">
      <div className={styles.sectionShell}>
        <Reveal className={styles.momentsHeader}><div><p className={styles.eyebrow}>{brand.gallery.eyebrow}</p><h2 id="moments-heading">{brand.gallery.title}<br /><em>{brand.gallery.emphasis}</em></h2></div><p className={styles.galleryLead}>{brand.gallery.lead}</p></Reveal>
        <div className={styles.momentGrid}>
          {brand.gallery.images.map((moment, index) => <Reveal delay={index * 0.05} key={moment.label}><button className={`${styles.moment} ${styles[`moment${index + 1}`]}`} type="button" onClick={() => openLightbox(index)} aria-label={`Open gallery image: ${moment.label}`}><MotionParallax className={styles.imageParallax} distance={10}><Image src={moment.src} alt={moment.alt} fill sizes="(max-width: 768px) 88vw, 35vw" loading="lazy" /></MotionParallax><span className={styles.momentOverlay} aria-hidden="true" /><span className={styles.momentCaption}>{moment.label}</span></button></Reveal>)}
        </div>
      </div>
    </section>
    {activeMoment && activeIndex !== null && <div className={styles.lightboxBackdrop} role="presentation" onMouseDown={(event) => { if (event.currentTarget === event.target) closeLightbox(); }}>
      <div ref={dialogRef} className={styles.lightbox} role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
        <div className={styles.lightboxImage}><Image src={activeMoment.src} alt={activeMoment.alt} fill sizes="(max-width: 768px) 92vw, 78vw" priority /></div>
        <div className={styles.lightboxBar}><div><p className={styles.lightboxEyebrow}>{brand.identity.name} gallery</p><h3 id="lightbox-title">{activeMoment.label}</h3></div><div className={styles.lightboxControls}><button type="button" onClick={() => setActiveIndex((activeIndex - 1 + brand.gallery.images.length) % brand.gallery.images.length)} aria-label={brand.gallery.lightboxLabels.previous} title={brand.gallery.lightboxLabels.previous}><ArrowLeft aria-hidden="true" size={18} /></button><button type="button" onClick={() => setActiveIndex((activeIndex + 1) % brand.gallery.images.length)} aria-label={brand.gallery.lightboxLabels.next} title={brand.gallery.lightboxLabels.next}><ArrowRight aria-hidden="true" size={18} /></button><button ref={closeButtonRef} type="button" onClick={closeLightbox} aria-label={brand.gallery.lightboxLabels.close} title={brand.gallery.lightboxLabels.close}><X aria-hidden="true" size={18} /></button></div></div>
      </div>
    </div>}
  </>;
}
