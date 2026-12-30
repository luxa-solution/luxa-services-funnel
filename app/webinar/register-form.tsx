"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { MARKETING_CONSENT_TEXT, WEBINAR } from "../../lib/webinar";
import styles from "./webinar.module.css";

const stamp = (time: number) => new Date(time).toISOString().replace(/[-:]|\.\d{3}/g, "");
const calendarUrl =
  "https://calendar.google.com/calendar/render?" +
  new URLSearchParams({
    action: "TEMPLATE",
    text: WEBINAR.title,
    dates: `${stamp(WEBINAR.startsAt)}/${stamp(WEBINAR.endsAt)}`,
    details: `Live on Telegram: ${WEBINAR.telegram}`,
  });
const inviteUrl =
  "https://wa.me/?text=" +
  encodeURIComponent(
    `I am joining this free live session on why customers choose one brand over another. Friday 15 January, 8:30 PM: ${WEBINAR.url}`,
  );

type Failure = { message: string; field?: string };

export function RegisterForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [failure, setFailure] = useState<Failure | null>(null);
  const [ended, setEnded] = useState(false);
  const doneHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const check = () => setEnded(Date.now() >= WEBINAR.endsAt);
    check();
    const timer = setInterval(check, 20_000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    if (status === "done") doneHeading.current?.focus();
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus("sending");
    setFailure(null);
    try {
      const response = await fetch("/api/webinar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          website: data.get("website"),
          marketing: data.get("marketing") === "on",
        }),
      });
      if (response.ok) return setStatus("done");
      const result = await response.json().catch(() => ({}));
      setFailure({ message: result.error ?? "We could not save your registration.", field: result.field });
    } catch {
      setFailure({ message: "Your connection dropped, so we did not get your details." });
    }
    setStatus("idle");
  }

  if (status === "done") {
    return (
      <div className={styles.card}>
        <h2 ref={doneHeading} tabIndex={-1} className={styles.cardTitle}>You are registered. One step left.</h2>
        <p>The session is on our Telegram channel. Join now so that you are already there when it starts.</p>
        <a className={styles.primary} href={WEBINAR.telegram}>Join the Telegram channel</a>
        <div className={styles.row}>
          <a className={styles.secondary} href={calendarUrl} target="_blank" rel="noopener">Add to calendar</a>
          <a className={styles.secondary} href={inviteUrl} target="_blank" rel="noopener">Invite someone</a>
        </div>
      </div>
    );
  }

  if (ended) {
    return (
      <div className={styles.card}>
        <h2 className={styles.cardTitle}>This session has ended.</h2>
        <p>Join our Telegram channel to hear about the next one.</p>
        <a className={styles.primary} href={WEBINAR.telegram}>Join the Telegram channel</a>
      </div>
    );
  }

  return (
    <form className={styles.card} onSubmit={submit}>
      <div className={styles.row}>
        <label className={styles.field}>
          Your name
          <input name="name" type="text" autoComplete="name" required minLength={2} maxLength={100}
            aria-invalid={failure?.field === "name"} aria-describedby={failure ? "webinar-error" : undefined} />
        </label>
        <label className={styles.field}>
          Email address
          <input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com"
            aria-invalid={failure?.field === "email"} aria-describedby={failure ? "webinar-error" : undefined} />
        </label>
      </div>
      <div className={styles.trap} aria-hidden="true">
        <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <label className={styles.consent}>
        <input name="marketing" type="checkbox" />
        <span>{MARKETING_CONSENT_TEXT} <span className={styles.optional}>(Optional)</span></span>
      </label>
      <button className={styles.primary} type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Registering…" : "Register free"}
      </button>
      {failure && (
        <p id="webinar-error" role="alert" className={styles.error}>
          {failure.message}
          {!failure.field && <> Try again, or <a href={WEBINAR.telegram}>join on Telegram directly</a>.</>}
        </p>
      )}
      <p className={styles.small}>
        We use your email to remind you about this session. We send anything else only if you tick the box.
      </p>
    </form>
  );
}
