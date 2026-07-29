"use client";

import { useMemo, useState } from "react";

import { brand } from "@/config/brand";
import { Reveal } from "@/components/animations/Reveal";
import { MotionHover } from "@/components/motion";

import styles from "./experience.module.css";

export function MenuExperience() {
  const allFilter = brand.menu.filters[0];
  const [activeFilter, setActiveFilter] = useState<(typeof brand.menu.filters)[number]>(allFilter);
  const visibleItems = useMemo(() => activeFilter === allFilter ? brand.menu.items : brand.menu.items.filter((item) => item.category === activeFilter), [activeFilter, allFilter]);

  return (
    <section className={styles.menuExperience} id="experience-menu" aria-labelledby="experience-menu-heading">
      <div className={styles.experienceShell}>
        <Reveal className={styles.experienceIntro}><p className={styles.eyebrow}>{brand.menu.eyebrow}</p><h2 id="experience-menu-heading">{brand.menu.title}<br /><em>{brand.menu.emphasis}</em></h2><p>{brand.menu.intro}</p></Reveal>
        <div className={styles.filterBar} role="group" aria-label={brand.menu.filtersLabel}>
          {brand.menu.filters.map((filter) => <button className={styles.filterButton} type="button" aria-pressed={activeFilter === filter} key={filter} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
        </div>
        <p className="sr-only" role="status" aria-live="polite">{visibleItems.length} {brand.menu.resultsLabel}: {activeFilter}</p>
        <div className={styles.menuItems}>
          {visibleItems.length > 0 ? visibleItems.map((item, index) => <Reveal key={item.name} delay={index * 0.035}><MotionHover><article className={styles.menuItem}><div><p className={styles.menuCategory}>{item.category}</p><h3>{item.name}</h3><p className={styles.menuNote}>{item.note}</p></div><span>{item.price}</span></article></MotionHover></Reveal>) : <p className={styles.menuEmpty}>{brand.menu.emptyState}</p>}
        </div>
      </div>
    </section>
  );
}
