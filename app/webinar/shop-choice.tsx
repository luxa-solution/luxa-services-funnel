"use client";

import { useState } from "react";
import { useLocale } from "../../lib/locale-context";
import { webinarCopy } from "./copy";
import styles from "./webinar.module.css";

export function ShopChoice() {
  const copy = webinarCopy[useLocale().locale].shops;
  const [pick, setPick] = useState<"a" | "b" | null>(null);
  return (
    <>
      <div className={styles.shops}>
        <button type="button" className={styles.shop} aria-pressed={pick === "a"} onClick={() => setPick("a")}>
          <span className={styles.shopTop}><span>{copy.a.name}</span><span>{copy.a.price}</span></span>
          <span>{copy.a.speed}</span>
          <span className={styles.bubble}>{copy.a.reply}</span>
        </button>
        <button type="button" className={styles.shop} aria-pressed={pick === "b"} onClick={() => setPick("b")}>
          <span className={styles.shopTop}><span>{copy.b.name}</span><span>{copy.b.price}</span></span>
          <span>{copy.b.speed}</span>
          <span className={styles.bubble}>{copy.b.reply}</span>
        </button>
      </div>
      <p className={styles.answer} aria-live="polite">
        {pick === null && copy.none}
        {pick === "a" && copy.pickedA}
        {pick === "b" && copy.pickedB}
      </p>
    </>
  );
}
