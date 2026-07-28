"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/utils/cn";
import styles from "./site-header.module.css";

const navigation = [
  { label: "Menu", href: "#experience-menu" },
  { label: "Our story", href: "#story" },
  { label: "Visit", href: "#visit-us" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={cn(styles.header, scrolled && styles.scrolled)} aria-label="Primary navigation">
      <Link className={styles.wordmark} href="/" aria-label="Premium Cafe home">
        <span className={styles.mark} aria-hidden="true">P</span>
        <span>Premium Cafe</span>
      </Link>

      <div className={styles.desktopLinks}>
        {navigation.map((item) => (
          <Link className={styles.link} href={item.href} key={item.href}>{item.label}</Link>
        ))}
      </div>

      <Link className={styles.reserveLink} href="#reserve">Reserve a table</Link>

      <button
        className={styles.menuButton}
        type="button"
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={19} strokeWidth={1.5} /> : <Menu size={19} strokeWidth={1.5} />}
      </button>

      <div className={cn(styles.mobileMenu, menuOpen && styles.mobileMenuOpen)} id="mobile-navigation" aria-hidden={!menuOpen}>
        {navigation.map((item) => (
          <Link className={styles.mobileLink} href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>
        ))}
        <Link className={styles.mobileReserve} href="#reserve" onClick={() => setMenuOpen(false)}>Reserve a table</Link>
      </div>
    </nav>
  );
}
