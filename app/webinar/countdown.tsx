"use client";

import { useEffect, useState } from "react";
import { Clock3 } from "lucide-react";
import type { Locale } from "../../lib/locale";
import { useLocale } from "../../lib/locale-context";
import { WEBINAR, timeLeft } from "../../lib/webinar";
import { webinarCopy } from "./copy";
import styles from "./webinar.module.css";

const formats = {
  en: { day: "en-GB", time: "en-US" },
  ar: { day: "ar-EG-u-nu-latn", time: "ar-EG-u-nu-latn" },
} as const;

/** The start time where the visitor is, e.g. "Friday 15 January, 2:30 PM your time". */
function visitorStartTime(locale: Locale) {
  const start = new Date(WEBINAR.startsAt);
  const day = new Intl.DateTimeFormat(formats[locale].day, { weekday: "long", day: "numeric", month: "long" })
    .format(start)
    .replace(/[,،]/g, "");
  const time = new Intl.DateTimeFormat(formats[locale].time, {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(start);
  return `${day}${locale === "ar" ? "،" : ","} ${time} ${webinarCopy[locale].countdown.yourTime}`;
}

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
    <>
      <div className={styles.countdownRow}>
        <span>{copy.startsIn}</span>
        <div className={styles.units} role="timer" aria-label={copy.startsIn}>
          {(["days", "hours", "minutes", "seconds"] as const).map((unit) => (
            <span key={unit}><b key={unit === "seconds" ? left?.seconds : unit} className={unit === "seconds" ? styles.tick : undefined}>{left === null ? "–" : String(left[unit]).padStart(2, "0")}</b>{copy[unit]}</span>
          ))}
        </div>
      </div>
      {/* Known only in the browser, so the first render keeps an empty line. */}
      <p className={styles.localTime}><Clock3 size={16} aria-hidden />{now === null ? "\u00a0" : visitorStartTime(locale)}</p>
    </>
  );
}
