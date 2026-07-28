import styles from "./hero.module.css";

export function HeroBackground() {
  return (
    <div className={styles.background} aria-hidden="true"><div className={styles.glow} /><div className={styles.noise} /><div className={styles.vignette} /></div>
  );
}
