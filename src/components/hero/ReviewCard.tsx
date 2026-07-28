import styles from "./hero.module.css";

export function ReviewCard() {
  return <div className={styles.reviewCard} aria-label="Customer reviews"><div className={styles.reviewAvatars} aria-hidden="true"><span>AL</span><span>MJ</span><span>RK</span></div><div><p>Loved by 2,000+ coffee lovers</p><p><strong>★★★★★</strong> <b>4.9</b> <span>(320 reviews)</span></p></div></div>;
}
