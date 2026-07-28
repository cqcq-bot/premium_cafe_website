import Link from "next/link";
import styles from "./hero.module.css";

export function ScrollIndicator() {
  return <Link className={styles.scrollIndicator} href="#hero-end" aria-label="Scroll to continue"><span>Scroll to explore</span><i aria-hidden="true" /></Link>;
}
