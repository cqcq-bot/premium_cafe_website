import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { brand } from "@/config/brand";
import styles from "./hero.module.css";

export function HeroButtons() {
  return <div className={styles.actions}><Link className={styles.primaryAction} href={brand.hero.actions.menuHref}>{brand.hero.actions.menu} <ArrowRight aria-hidden="true" size={17} /></Link><Link className={styles.secondaryAction} href={brand.hero.actions.visitHref}>{brand.hero.actions.visit}</Link><Link className={styles.tertiaryAction} href={brand.hero.actions.reserveHref}>{brand.hero.actions.reserve}</Link></div>;
}
