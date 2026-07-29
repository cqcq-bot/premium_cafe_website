import Link from "next/link";
import { ArrowUpRight, AtSign, Globe2, MapPin, Phone } from "lucide-react";

import { brand } from "@/config/brand";

import styles from "./site-footer.module.css";

export function SiteFooter() {
  return <div className={styles.footer}>
    <div className={styles.footerTop}>
      <div className={styles.footerBrand}>
        <Link className={styles.wordmark} href="#home" aria-label={brand.identity.logo.alt}><span className={styles.mark} aria-hidden="true">{brand.identity.logo.mark}</span><span>{brand.identity.logo.wordmark}</span></Link>
        <p className={styles.footerIntro}>{brand.footer.intro}</p>
        <a className={styles.addressLink} href={brand.contact.mapsHref} target="_blank" rel="noreferrer"><MapPin aria-hidden="true" size={15} />{brand.footer.addressLinkLabel}<ArrowUpRight aria-hidden="true" size={14} /></a>
      </div>
      <div className={styles.footerLinks}>
        <nav aria-label={brand.footer.exploreLabel}><p>{brand.footer.exploreLabel}</p>{brand.footer.exploreLinks.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}</nav>
        <nav aria-label={brand.footer.connectLabel}><p>{brand.footer.connectLabel}</p><a href={brand.contact.phoneHref}><Phone aria-hidden="true" size={14} />{brand.contact.phoneDisplay}</a><a href={brand.contact.instagramHref} target="_blank" rel="noreferrer"><AtSign aria-hidden="true" size={14} />{brand.footer.socialLabels.instagram}</a><a href={brand.contact.facebookHref} target="_blank" rel="noreferrer"><Globe2 aria-hidden="true" size={14} />{brand.footer.socialLabels.facebook}</a></nav>
      </div>
    </div>
    <div className={styles.footerBottom}><span>&copy; {new Date().getFullYear()} {brand.identity.name}</span><span>{brand.footer.tagline}</span></div>
  </div>;
}
