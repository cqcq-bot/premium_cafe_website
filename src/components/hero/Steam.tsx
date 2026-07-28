import styles from "./hero.module.css";

export function Steam() {
  return <div className={styles.steam}>{[0, 1, 2].map((item) => <span key={item} />)}</div>;
}
