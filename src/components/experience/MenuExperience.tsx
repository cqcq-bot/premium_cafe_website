"use client";

import { useMemo, useState } from "react";

import { menuFilters, menuItems, type MenuFilter } from "@/constants/customer-experience";
import { Reveal } from "@/components/animations/Reveal";
import { MotionHover } from "@/components/motion";

import styles from "./experience.module.css";

export function MenuExperience() {
  const [activeFilter, setActiveFilter] = useState<MenuFilter>("All");
  const visibleItems = useMemo(() => activeFilter === "All" ? menuItems : menuItems.filter((item) => item.category === activeFilter), [activeFilter]);

  return (
    <section className={styles.menuExperience} id="experience-menu" aria-labelledby="experience-menu-heading">
      <div className={styles.experienceShell}>
        <Reveal className={styles.experienceIntro}><p className={styles.eyebrow}>The full menu</p><h2 id="experience-menu-heading">Choose your<br /><em>kind of pause.</em></h2><p>From the first espresso to something sweet at the end, every part of the menu is made to be discovered at its own pace.</p></Reveal>
        <div className={styles.filterBar} role="group" aria-label="Menu categories">
          {menuFilters.map((filter) => <button className={styles.filterButton} type="button" aria-pressed={activeFilter === filter} key={filter} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
        </div>
        <div className={styles.menuItems} aria-live="polite">
          {visibleItems.map((item, index) => <Reveal key={item.name} delay={index * 0.035}><MotionHover><article className={styles.menuItem}><div><p className={styles.menuCategory}>{item.category}</p><h3>{item.name}</h3><p className={styles.menuNote}>{item.note}</p></div><span>{item.price}</span></article></MotionHover></Reveal>)}
        </div>
      </div>
    </section>
  );
}
