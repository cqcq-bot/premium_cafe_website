import Link from "next/link";
import { Star } from "lucide-react";

import { brand } from "@/config/brand";
import styles from "./hero.module.css";

export function ReviewCard() {
  return <Link className={styles.reviewCard} href="#reviews" aria-label={`See ${brand.identity.name} Google reviews`}><div className={styles.reviewAvatars} aria-hidden="true">{brand.reviews.avatarLabels.map((label) => <span key={label}>{label}</span>)}</div><div><p>{brand.reviews.cardIntro}</p><p><strong><Star aria-hidden="true" size={12} fill="currentColor" /> {brand.reviews.rating.toFixed(1)}</strong> <b>{brand.reviews.reviewCount}+ reviews</b></p></div></Link>;
}
