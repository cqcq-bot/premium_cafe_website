import Link from "next/link";
import { brand } from "@/config/brand";
import styles from "./hero.module.css";

export function ScrollIndicator() {
  return <Link className={styles.scrollIndicator} href="#hero-end" aria-label={brand.hero.scrollAriaLabel}><span>{brand.hero.scrollLabel}</span><i aria-hidden="true" /></Link>;
}
