"use client";

import { useState } from "react";
import styles from "./webinar.module.css";

export function ShopChoice() {
  const [pick, setPick] = useState<"a" | "b" | null>(null);
  return (
    <>
      <div className={styles.shops}>
        <button type="button" className={styles.shop} aria-pressed={pick === "a"} onClick={() => setPick("a")}>
          <span className={styles.shopTop}><span>Shop A</span><span>$18</span></span>
          <span>Replied the next day</span>
          <span className={styles.bubble}>Available.</span>
        </button>
        <button type="button" className={styles.shop} aria-pressed={pick === "b"} onClick={() => setPick("b")}>
          <span className={styles.shopTop}><span>Shop B</span><span>$19</span></span>
          <span>Replied in five minutes</span>
          <span className={styles.bubble}>
            Good afternoon. Yes, we have it in black and brown. Here is a clear photo. If you order now, it reaches you
            tomorrow before noon.
          </span>
        </button>
      </div>
      <p className={styles.answer} aria-live="polite">
        {pick === null && "An example with made-up prices. Your answer stays on this page."}
        {pick === "a" &&
          "Price matters. Now imagine you needed the bag tomorrow. Would you still be waiting for that reply?"}
        {pick === "b" &&
          "It was the same bag, and it cost more. Shop B answered your worries before you had to ask. That is what we will teach."}
      </p>
    </>
  );
}
