"use client";

import { ArrowUp, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

import { brand, getWhatsAppUrl } from "@/config/brand";

import styles from "./floating-actions.module.css";

export function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > window.innerHeight * 0.8);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <nav className={styles.actions} aria-label="Quick actions">
      <a className={`${styles.action} ${styles.whatsapp}`} href={getWhatsAppUrl()} target="_blank" rel="noreferrer" aria-label={`Chat with ${brand.identity.name} on WhatsApp`} title="Chat on WhatsApp">
        <MessageCircle aria-hidden="true" size={20} strokeWidth={1.8} />
      </a>
      <button className={`${styles.action} ${styles.backToTop} ${showBackToTop ? styles.visible : ""}`} type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" title="Back to top" tabIndex={showBackToTop ? 0 : -1}>
        <ArrowUp aria-hidden="true" size={19} strokeWidth={1.6} />
      </button>
    </nav>
  );
}
