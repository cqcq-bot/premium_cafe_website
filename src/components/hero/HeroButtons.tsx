import Link from "next/link";
import { ArrowRight } from "lucide-react";

import styles from "./hero.module.css";

export function HeroButtons() {
  return <div className={styles.actions}><Link className={styles.primaryAction} href="#experience-menu">Explore Our Menu <ArrowRight aria-hidden="true" size={17} /></Link><Link className={styles.secondaryAction} href="#story">Our Story</Link></div>;
}
