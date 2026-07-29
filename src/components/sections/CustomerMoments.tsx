"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { brand } from "@/config/brand";

import { Reveal } from "@/components/animations/Reveal";
import { MotionParallax } from "@/components/motion";
import styles from "./brand-story.module.css";

const focusableSelector = "button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled])";

const editorialTiles = [
  { type: "photo", src: "/images/brand-story/moment-interior.jpg", alt: "A bright cafe table surrounded by greenery and glass windows", label: "The room", className: "tileRoom" },
  { type: "quote", quote: "Make time for the good things.", detail: "A slower table in the middle of the day.", className: "tileQuote" },
  { type: "photo", src: "/images/brand-story/moment-pour.jpg", alt: "Coffee being prepared by hand in a warm cafe setting", label: "The ritual", className: "tileRitual" },
  { type: "brand", className: "tileBrand" },
  { type: "photo", src: "/images/brand-story/signature-pastry.jpg", alt: "A fresh pastry prepared for the cafe counter", label: "From the oven", className: "tileFood" },
  { type: "type", className: "tileType" },
  { type: "photo", src: "/images/brand-story/moment-detail.jpg", alt: "A considered cafe detail in warm natural light", label: "Small details", className: "tileDetail" },
  { type: "photo", src: "/images/brand-story/moment-people.jpg", alt: "Friends sharing a table over coffee", label: "Together", className: "tilePeople" },
  { type: "photo", src: "/images/brand-story/signature-espresso.jpg", alt: "A close-up of a carefully prepared espresso", label: "The bean", className: "tileBean" },
  { type: "photo", src: "/images/brand-story/moment-cup.jpg", alt: "A coffee cup catching soft morning light", label: "The pause", className: "tilePause" },
  { type: "photo", src: "/images/brand-story/instagram-room.jpg", alt: "Sunlit tables inside a leafy cafe", label: "The window seat", className: "tileWindow" },
  { type: "story", className: "tileStory" },
  { type: "photo", src: "/images/brand-story/signature-latte.jpg", alt: "A latte served with a delicate finish", label: "Made by hand", className: "tileLatte" },
  { type: "review", className: "tileReview" },
  { type: "photo", src: "/images/brand-story/signature-cold-brew.jpg", alt: "A cold brew coffee prepared for a warm afternoon", label: "Slow afternoon", className: "tileColdBrew" },
  { type: "location", className: "tileLocation" },
  { type: "photo", src: "/images/brand-story/instagram-cup.jpg", alt: "An iced latte in soft morning light", label: "First light", className: "tileMorning" },
] as const;

const photoTiles = editorialTiles.filter((tile) => tile.type === "photo");

export function CustomerMoments() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const focusCloseOnOpenRef = useRef(false);
  const activeMoment = activeIndex === null ? null : photoTiles[activeIndex];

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
        setActiveIndex((current) => current === null ? null : (current + direction + photoTiles.length) % photoTiles.length);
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
        <div className={styles.editorialCanvas}>
          <div className={styles.momentGrid}>
          {editorialTiles.map((tile, index) => <Reveal className={`${styles.tileFrame} ${styles[tile.className]}`} delay={index * 0.04} key={tile.className}>
            {tile.type === "photo" ? <button className={`${styles.moment} ${styles[tile.className]}`} type="button" onClick={() => openLightbox(photoTiles.indexOf(tile))} aria-label={`Open gallery image: ${tile.label}`}>
              <MotionParallax className={styles.imageParallax} distance={8}><Image src={tile.src} alt={tile.alt} fill sizes="(max-width: 768px) 88vw, 32vw" loading="lazy" /></MotionParallax><span className={styles.momentOverlay} aria-hidden="true" /><span className={styles.momentCaption}>{tile.label}</span>
            </button> : <article className={`${styles.editorialTile} ${styles[tile.className]}`}>
              {tile.type === "quote" && <><span className={styles.tileKicker}>A note from D&apos; Cafe</span><p>{tile.quote}</p><span className={styles.tileDetail}>{tile.detail}</span></>}
              {tile.type === "brand" && <><span className={styles.brandMark}>D&apos;</span><span className={styles.brandName}>Cafe</span><span className={styles.brandRule}>Coffee · Food · Company</span></>}
              {tile.type === "type" && <><span className={styles.typeOverline}>Daily ritual / 01</span><p>Good coffee<br /><em>takes its time.</em></p><span className={styles.typeIndex}>JB · 2024</span></>}
              {tile.type === "story" && <><span className={styles.typeOverline}>The D&apos; Cafe point of view</span><p className={styles.storyText}>A room for<br /><em>small celebrations.</em></p><span className={styles.typeIndex}>Come as you are · stay awhile</span></>}
              {tile.type === "review" && <><span className={styles.reviewStars}>★★★★★</span><p className={styles.reviewText}>“The coffee, food and atmosphere make every visit feel special.”</p><span className={styles.typeIndex}>— A regular at D&apos; Cafe</span></>}
              {tile.type === "location" && <><span className={styles.typeOverline}>Find us here</span><p className={styles.locationText}>Taman<br /><em>Sri Tebrau</em></p><span className={styles.typeIndex}>Johor Bahru · Malaysia</span></>}
            </article>}
          </Reveal>)}
          </div>
        </div>
        <a className={styles.galleryInstagramCta} href={brand.contact.instagramHref} target="_blank" rel="noreferrer">Follow us on Instagram ↗</a>
      </div>
    </section>
    {activeMoment && activeIndex !== null && <div className={styles.lightboxBackdrop} role="presentation" onMouseDown={(event) => { if (event.currentTarget === event.target) closeLightbox(); }}>
      <div ref={dialogRef} className={styles.lightbox} role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
        <div className={styles.lightboxImage}><Image src={activeMoment.src} alt={activeMoment.alt} fill sizes="(max-width: 768px) 92vw, 78vw" priority /></div>
        <div className={styles.lightboxBar}><div><p className={styles.lightboxEyebrow}>{brand.identity.name} gallery</p><h3 id="lightbox-title">{activeMoment.label}</h3></div><div className={styles.lightboxControls}><button type="button" onClick={() => setActiveIndex((activeIndex - 1 + photoTiles.length) % photoTiles.length)} aria-label={brand.gallery.lightboxLabels.previous} title={brand.gallery.lightboxLabels.previous}><ArrowLeft aria-hidden="true" size={18} /></button><button type="button" onClick={() => setActiveIndex((activeIndex + 1) % photoTiles.length)} aria-label={brand.gallery.lightboxLabels.next} title={brand.gallery.lightboxLabels.next}><ArrowRight aria-hidden="true" size={18} /></button><button ref={closeButtonRef} type="button" onClick={closeLightbox} aria-label={brand.gallery.lightboxLabels.close} title={brand.gallery.lightboxLabels.close}><X aria-hidden="true" size={18} /></button></div></div>
      </div>
    </div>}
  </>;
}
