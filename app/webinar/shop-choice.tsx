"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { useLocale } from "../../lib/locale-context";
import { webinarCopy } from "./copy";
import styles from "./webinar.module.css";

export function ShopChoice() {
  const copy = webinarCopy[useLocale().locale].shops;
  const [pick, setPick] = useState<"a" | "b" | null>(null);
  return (
    <div className={styles.shops}>
      {(["a", "b"] as const).map((key) => (
        <button key={key} type="button" data-reveal className={styles.shop} aria-pressed={pick === key} onClick={() => setPick(key)}>
          <span className={styles.avatar} aria-hidden>
            {pick === key ? <Check size={20} /> : copy[key].name.slice(-1)}
          </span>
          <span className={styles.message}>
            <span className={styles.shopTop}>{copy[key].name}<bdi>{copy[key].price}</bdi></span>
            <span className={styles.speed}>{copy[key].speed}</span>
            <span>{copy[key].reply}</span>
          </span>
        </button>
      ))}
      <p className={styles.answer} aria-live="polite">
        <span key={pick} className={pick ? styles.swap : undefined}>
          {pick === null ? copy.none : pick === "a" ? copy.pickedA : copy.pickedB}
        </span>
      </p>
    </div>
  );
}
