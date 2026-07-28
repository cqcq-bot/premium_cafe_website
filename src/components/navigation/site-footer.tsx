import Link from "next/link";

import styles from "./site-footer.module.css";

export function SiteFooter() {
  return <div className={styles.footer}><div className={styles.footerTop}><Link className={styles.wordmark} href="/" aria-label="Premium Cafe home"><span className={styles.mark} aria-hidden="true">P</span><span>Premium Cafe</span></Link><div className={styles.footerLinks}><div><p>Explore</p><Link href="#experience-menu">Menu</Link><Link href="#story">Our story</Link><Link href="#visit-us">Visit</Link></div><div><p>Connect</p><a href="mailto:hello@premiumcafe.example">Email us</a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a><a href="tel:+60321811234">+60 3 2181 1234</a></div></div></div><div className={styles.footerBottom}><span>© {new Date().getFullYear()} Premium Cafe</span><span>Made for slower mornings.</span></div></div>;
}
