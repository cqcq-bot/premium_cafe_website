"use client";

import { useEffect, useState } from "react";

import styles from "./brand-intro.module.css";

const introSessionKey = "dcafe-brand-intro-seen";
const introDuration = 2200;

export function BrandIntro({ onFinished }: { onFinished?: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.sessionStorage.setItem(introSessionKey, "true");
      return;
    }

    if (window.sessionStorage.getItem(introSessionKey)) return;

    const startTimeout = window.setTimeout(() => setVisible(true), 0);
    const timeout = window.setTimeout(() => {
      window.sessionStorage.setItem(introSessionKey, "true");
      setVisible(false);
      onFinished?.();
    }, introDuration);

    return () => {
      window.clearTimeout(startTimeout);
      window.clearTimeout(timeout);
    };
  }, [onFinished]);

  useEffect(() => {
    if (!visible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className={styles.intro} aria-hidden="true">
      <div className={styles.wordmark}><span>D&apos;</span> Cafe</div>
      <div className={styles.cupScene}>
        <div className={styles.steam} aria-hidden="true"><i /><i /><i /></div>
        <div className={styles.saucer} />
        <div className={styles.cup}>
          <div className={styles.handle} />
          <div className={styles.cupBody}>
            <div className={styles.cupRim}>
              <div className={styles.crema}>
                <i className={styles.cremaRipple} /><i className={styles.cremaRipple} /><i className={styles.cremaRipple} />
                <div className={styles.milkSurface}>
                  <svg className={styles.rosetta} viewBox="0 0 160 72" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path className={styles.rosettaStem} d="M80 66C80 54 80 42 80 25" />
                    <path className={styles.rosettaLeaf} d="M80 51C69 47 59 41 57 34C68 34 76 38 80 44" />
                    <path className={styles.rosettaLeaf} d="M80 51C91 47 101 41 103 34C92 34 84 38 80 44" />
                    <path className={styles.rosettaLeaf} d="M80 43C70 39 63 33 62 27C71 27 77 31 80 36" />
                    <path className={styles.rosettaLeaf} d="M80 43C90 39 97 33 98 27C89 27 83 31 80 36" />
                    <path className={styles.rosettaLeaf} d="M80 35C73 31 69 26 70 21C76 22 79 26 80 29" />
                    <path className={styles.rosettaLeaf} d="M80 35C87 31 91 26 90 21C84 22 81 26 80 29" />
                    <path className={styles.rosettaTip} d="M80 25C76 19 77 13 80 8C83 13 84 19 80 25Z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.pourStream} aria-hidden="true" />
      </div>
    </div>
  );
}
