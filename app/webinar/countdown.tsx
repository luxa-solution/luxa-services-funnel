"use client";

import { useEffect, useState } from "react";
import { useLocale } from "../../lib/locale-context";
import { WEBINAR, timeLeft } from "../../lib/webinar";
import { webinarCopy } from "./copy";
import styles from "./webinar.module.css";

export function Countdown() {
  const { locale } = useLocale();
  const copy = webinarCopy[locale].countdown;
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const time = Date.now();
      setNow(time);
      // Wait for the next whole second, so the display never drifts or skips.
      if (time < WEBINAR.endsAt) timer = setTimeout(tick, ((WEBINAR.endsAt - time) % 1000) + 10);
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  if (now !== null && now >= WEBINAR.endsAt) return <strong>{copy.ended}</strong>;
  if (now !== null && now >= WEBINAR.startsAt) {
    return <a className={styles.live} href={WEBINAR.telegram}>{copy.live}</a>;
  }

  const left = now === null ? null : timeLeft(now);
  return (
    <div className={styles.countdownRow}>
      <span>{copy.startsIn}</span>
      <div className={styles.units} role="timer" aria-label={copy.startsIn}>
        {(["days", "hours", "minutes", "seconds"] as const).map((unit) => (
          <span key={unit}><b key={unit === "seconds" ? left?.seconds : unit} className={unit === "seconds" ? styles.tick : undefined}>{left === null ? "–" : String(left[unit]).padStart(2, "0")}</b>{copy[unit]}</span>
        ))}
      </div>
    </div>
  );
}
