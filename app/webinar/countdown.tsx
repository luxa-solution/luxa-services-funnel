"use client";

import { useEffect, useState } from "react";
import { WEBINAR } from "../../lib/webinar";
import styles from "./webinar.module.css";

/** The start time where the visitor is, e.g. "Friday 15 January, 2:30 PM your time". */
function visitorStartTime() {
  const start = new Date(WEBINAR.startsAt);
  const day = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" })
    .format(start)
    .replace(",", "");
  const time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(start);
  return `${day}, ${time} your time`;
}

export function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const timer = setInterval(tick, 20_000);
    return () => clearInterval(timer);
  }, []);

  if (now !== null && now >= WEBINAR.endsAt) return <strong>This session has ended</strong>;
  if (now !== null && now >= WEBINAR.startsAt) {
    return <a className={styles.live} href={WEBINAR.telegram}>We are live. Open Telegram</a>;
  }

  const left = now === null ? null : Math.ceil((WEBINAR.startsAt - now) / 60_000);
  const parts = [
    ["days", left === null ? "–" : Math.floor(left / 1440)],
    ["hours", left === null ? "–" : Math.floor(left / 60) % 24],
    ["minutes", left === null ? "–" : left % 60],
  ] as const;
  return (
    <>
      <div className={styles.countdownRow}>
        <span>Starts in</span>
        <div className={styles.units}>
          {parts.map(([label, value]) => (
            <span key={label}><b>{value}</b>{label}</span>
          ))}
        </div>
      </div>
      {/* Known only in the browser, so the first render keeps an empty line. */}
      <p className={styles.localTime}>{now === null ? "\u00a0" : visitorStartTime()}</p>
    </>
  );
}
