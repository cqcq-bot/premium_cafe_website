"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Leaf, Search, Sparkles, X } from "lucide-react";
import { useMemo, useState } from "react";

import { chefRecommendations, menuFilterGroups, menuItems, type MenuFilterLabel, type MenuItem } from "@/data/menu";

import styles from "./experience.module.css";

export function MenuExperience() {
  const [activeFilter, setActiveFilter] = useState<MenuFilterLabel>("All");
  const [query, setQuery] = useState("");
  const reduceMotion = useReducedMotion();
  const visibleItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const activeGroup = menuFilterGroups.find((group) => group.label === activeFilter) ?? menuFilterGroups[0];
    return menuItems.filter((item) => {
      const matchesCategory = activeGroup.categories.some((category) => category === item.category);
      const matchesQuery = !normalizedQuery || [item.name, item.description, item.category, item.menuSection].join(" ").toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [activeFilter, query]);

  const renderItem = (item: MenuItem, index: number) => (
    <motion.article
      className={styles.menuItem}
      key={item.id}
      layout
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
      transition={{ duration: 0.36, delay: reduceMotion ? 0 : Math.min(index * 0.025, 0.18), ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.1 }}
      whileHover={reduceMotion ? undefined : { y: -3 }}
    >
      <div className={styles.menuItemBody}>
        <div className={styles.menuItemMeta}>
          <span>{item.category}</span>
          {item.legacy ? <span className={styles.legacyBadge}>Printed menu</span> : null}
          {item.vegetarian ? <span className={styles.vegetarianBadge}><Leaf aria-hidden="true" size={12} /> Vegetarian</span> : null}
        </div>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
      </div>
      <span className={styles.menuPrice}>{item.price}</span>
    </motion.article>
  );

  return (
    <section className={styles.menuExperience} id="experience-menu" aria-labelledby="experience-menu-heading">
      <div className={styles.experienceShell}>
        <div className={styles.experienceIntro}>
          <div>
            <p className={styles.eyebrow}>D&apos; Cafe / The menu</p>
            <h2 id="experience-menu-heading">Take your time.<br /><em>Choose well.</em></h2>
          </div>
          <p>From the first pour to a proper plate and something sweet, the full D&apos; Cafe menu is made for an unhurried table.</p>
        </div>

        <section className={styles.recommendations} aria-labelledby="recommendations-heading">
          <div className={styles.recommendationsHeading}>
            <div><p className={styles.eyebrow}>From the kitchen</p><h3 id="recommendations-heading"><Sparkles aria-hidden="true" size={18} /> Chef&apos;s recommendations</h3></div>
            <p>A considered short list of D&apos; Cafe signatures, selected from the menu.</p>
          </div>
          <div className={styles.recommendationsGrid}>{chefRecommendations.slice(0, 6).map((item, index) => <div className={styles.recommendation} key={item.id}><span>0{index + 1}</span><strong>{item.name}</strong><small>{item.price}</small></div>)}</div>
        </section>

        <div className={styles.menuToolbar}>
          <div className={styles.menuSearch} role="search">
            <Search aria-hidden="true" size={17} />
            <label>
              <span className="sr-only">Search menu</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the menu" type="search" />
            </label>
            {query ? <button className={styles.clearSearch} type="button" aria-label="Clear menu search" onClick={() => setQuery("")}><X aria-hidden="true" size={15} /></button> : null}
          </div>
        </div>

        <nav className={styles.menuNav} aria-label="Menu categories">
          <button className={styles.filterButton} type="button" aria-pressed={activeFilter === "All"} onClick={() => setActiveFilter("All")}><span>All</span>{activeFilter === "All" ? <motion.span className={styles.activeUnderline} layoutId="menu-active-underline" transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }} /> : null}</button>
          {menuFilterGroups.slice(1).map((group) => <button className={styles.filterButton} type="button" aria-pressed={activeFilter === group.label} key={group.label} onClick={() => setActiveFilter(group.label)}><span>{group.label}</span>{activeFilter === group.label ? <motion.span className={styles.activeUnderline} layoutId="menu-active-underline" transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }} /> : null}</button>)}
        </nav>

        <div className={styles.menuResults} aria-labelledby="menu-results-heading">
          <div className={styles.menuResultsHeader}>
            <div>
              <span className={styles.menuResultsLabel}>{query.trim() ? "Search results" : "Menu selections"}</span>
              <h3 id="menu-results-heading">{query.trim() ? `For "${query.trim()}"` : activeFilter === "All" ? "The full menu" : activeFilter}</h3>
            </div>
            <span className={styles.menuResultsCount}>{visibleItems.length} selections</span>
          </div>
          <p className="sr-only" role="status" aria-live="polite">{visibleItems.length} menu items shown for {activeFilter}</p>
          <AnimatePresence mode="popLayout" initial={false}>
            <div className={styles.menuItems} key={`${activeFilter}-${query}`}>
              {visibleItems.length > 0 ? visibleItems.map(renderItem) : <p className={styles.menuEmpty}>No menu items match that search.</p>}
            </div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
