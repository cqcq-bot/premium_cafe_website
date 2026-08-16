"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/utils/cn";
import { brand } from "@/config/brand";
import styles from "./site-header.module.css";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const firstLink = mobileMenuRef.current?.querySelector<HTMLAnchorElement>("a");
    firstLink?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const closeMobileMenu = () => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <nav className={cn(styles.header, scrolled && styles.scrolled)} aria-label="Primary navigation">
      <Link className={styles.wordmark} href="#home" aria-label={brand.identity.logo.alt}>
        <span className={styles.mark} aria-hidden="true">{brand.identity.logo.mark}</span>
        <span>{brand.identity.logo.wordmark}</span>
      </Link>

      <div className={styles.desktopLinks} onMouseLeave={() => setHoveredLink(null)}>
        {brand.navigation.links.map((item) => (
          <Link className={styles.link} href={item.href} key={item.href} onMouseEnter={() => setHoveredLink(item.href)}>
            {hoveredLink === item.href && !reduceMotion ? <motion.span layoutId="nav-bubble" className={styles.bubble} transition={{ type: "spring", stiffness: 420, damping: 24, mass: 0.65 }} /> : null}
            <span className={styles.linkLabel}>{item.label}</span>
          </Link>
        ))}
      </div>

      <Link className={styles.reserveLink} href={brand.navigation.cta.href}>{brand.navigation.cta.label}</Link>

      <button
        ref={menuButtonRef}
        className={styles.menuButton}
        type="button"
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={19} strokeWidth={1.5} /> : <Menu size={19} strokeWidth={1.5} />}
      </button>

      <div ref={mobileMenuRef} className={cn(styles.mobileMenu, menuOpen && styles.mobileMenuOpen)} id="mobile-navigation" aria-hidden={!menuOpen} inert={!menuOpen}>
        {brand.navigation.links.map((item) => (
          <Link className={styles.mobileLink} href={item.href} key={item.href} onClick={closeMobileMenu}>{item.label}</Link>
        ))}
        <Link className={styles.mobileReserve} href={brand.navigation.cta.href} onClick={closeMobileMenu}>{brand.navigation.cta.label}</Link>
      </div>
    </nav>
  );
}
