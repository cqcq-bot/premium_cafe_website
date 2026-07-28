import { Coffee, Gem, Armchair } from "lucide-react";

import styles from "./hero.module.css";

const features = [{ Icon: Gem, title: "Premium Beans", copy: "100% Arabica" }, { Icon: Coffee, title: "Freshly Brewed", copy: "Everyday" }, { Icon: Armchair, title: "Cozy Place", copy: "Warm & Relaxing" }];

export function InfoCard() {
  return <aside className={styles.infoCard} aria-label="Cafe highlights">{features.map(({ Icon, title, copy }) => <div className={styles.infoItem} key={title}><Icon aria-hidden="true" size={28} strokeWidth={1.35} /><strong>{title}</strong><span>{copy}</span></div>)}</aside>;
}
