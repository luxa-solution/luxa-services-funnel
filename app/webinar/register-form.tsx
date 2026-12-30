"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLocale } from "../../lib/locale-context";
import { MARKETING_CONSENT_TEXT, WEBINAR } from "../../lib/webinar";
import { webinarCopy, type WebinarCopy } from "./copy";
import styles from "./webinar.module.css";

const stamp = (time: number) => new Date(time).toISOString().replace(/[-:]|\.\d{3}/g, "");
const calendarUrl = (copy: WebinarCopy) =>
  "https://calendar.google.com/calendar/render?" +
  new URLSearchParams({
    action: "TEMPLATE",
    text: copy.title,
    dates: `${stamp(WEBINAR.startsAt)}/${stamp(WEBINAR.endsAt)}`,
    details: `${copy.done.calendarDetails} ${WEBINAR.telegram}`,
  });
const inviteUrl = (copy: WebinarCopy) =>
  "https://wa.me/?text=" + encodeURIComponent(`${copy.done.inviteText} ${WEBINAR.url}`);

type Failure = { message: string; field?: string };

export function RegisterForm() {
  const { locale } = useLocale();
  const copy = webinarCopy[locale];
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
          locale,
          website: data.get("website"),
          marketing: data.get("marketing") === "on",
        }),
      });
      if (response.ok) return setStatus("done");
      const result = await response.json().catch(() => ({}));
      setFailure({ message: result.error ?? copy.errors.unsaved, field: result.field });
    } catch {
      setFailure({ message: copy.errors.offline });
    }
    setStatus("idle");
  }

  if (status === "done") {
    return (
      <div className={styles.card}>
        <h2 ref={doneHeading} tabIndex={-1} className={styles.cardTitle}>{copy.done.heading}</h2>
        <p>{copy.done.text}</p>
        <a className={styles.primary} href={WEBINAR.telegram}>{copy.joinTelegram}</a>
        <div className={styles.row}>
          <a className={styles.secondary} href={calendarUrl(copy)} target="_blank" rel="noopener">{copy.done.calendar}</a>
          <a className={styles.secondary} href={inviteUrl(copy)} target="_blank" rel="noopener">{copy.done.invite}</a>
        </div>
      </div>
    );
  }

  if (ended) {
    return (
      <div className={styles.card}>
        <h2 className={styles.cardTitle}>{copy.ended.heading}</h2>
        <p>{copy.ended.text}</p>
        <a className={styles.primary} href={WEBINAR.telegram}>{copy.joinTelegram}</a>
      </div>
    );
  }

  return (
    <form className={styles.card} onSubmit={submit}>
      <div className={styles.row}>
        <label className={styles.field}>
          {copy.form.name}
          <input name="name" type="text" autoComplete="name" required minLength={2} maxLength={100}
            aria-invalid={failure?.field === "name"} aria-describedby={failure ? "webinar-error" : undefined} />
        </label>
        <label className={styles.field}>
          {copy.form.email}
          <input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com"
            aria-invalid={failure?.field === "email"} aria-describedby={failure ? "webinar-error" : undefined} />
        </label>
      </div>
      <div className={styles.trap} aria-hidden="true">
        <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <label className={styles.consent}>
        <input name="marketing" type="checkbox" />
        <span>{MARKETING_CONSENT_TEXT[locale]} <span className={styles.optional}>{copy.form.optional}</span></span>
      </label>
      <button className={styles.primary} type="submit" disabled={status === "sending"}>
        {status === "sending" ? copy.form.sending : copy.registerFree}
      </button>
      {failure && (
        <p id="webinar-error" role="alert" className={styles.error}>
          {failure.message}
          {!failure.field && <> {copy.form.retryBefore}<a href={WEBINAR.telegram}>{copy.form.retryLink}</a>{copy.form.retryAfter}</>}
        </p>
      )}
      <p className={styles.small}>
        {copy.form.privacy}
      </p>
    </form>
  );
}
