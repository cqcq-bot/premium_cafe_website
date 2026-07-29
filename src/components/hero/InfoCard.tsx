import { Coffee, Leaf, MapPin } from "lucide-react";

import { brand } from "@/config/brand";
import styles from "./hero.module.css";

const icons = [Coffee, Leaf, MapPin] as const;

export function InfoCard() {
  return <aside className={styles.infoCard} aria-label={brand.hero.highlightsLabel}>{brand.hero.highlights.map(({ title, copy }, index) => { const Icon = icons[index] ?? Coffee; return <div className={styles.infoItem} key={title}><Icon aria-hidden="true" size={28} strokeWidth={1.35} /><strong>{title}</strong><span>{copy}</span></div>; })}</aside>;
}
