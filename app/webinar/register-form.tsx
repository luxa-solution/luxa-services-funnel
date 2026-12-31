"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CalendarPlus, Check, Clock3, LoaderCircle, LockKeyhole, Mail, Plus, Send, Share2, UserRound } from "lucide-react";
import { useLocale } from "../../lib/locale-context";
import { companyRoles, MARKETING_CONSENT_TEXT, WEBINAR } from "../../lib/webinar";
import { RegistrationNotice } from "./registration-notice";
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

type Failure = { key: keyof WebinarCopy["errors"]; field?: "name" | "email" };

function TelegramPlane() {
  return (
    <svg className={styles.plane} viewBox="0 0 280 210" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="webinar-mint" x2=".7" y2="1">
          <stop stopColor="#e0fff8" /><stop offset="1" stopColor="#4ce6c1" />
        </linearGradient>
      </defs>
      <path d="M-10 135C120 185 96 52 44 106S88 188 154 103" stroke="#89f9e390" strokeWidth="1.5" strokeDasharray="4 7" strokeLinecap="round" />
      <g>
        <path fill="#24af9f" d="m143 94 13 48 79-110z" />
        <path fill="#096b68" d="m156 142 29-24-20-9 70-77z" />
        <path fill="url(#webinar-mint)" d="M87 79 235 32l-92 62zM161 109l74-77-21 118z" />
        <path stroke="#edfff8" d="m87 79 148-47-74 77" />
      </g>
    </svg>
  );
}

export function RegisterForm({ font }: { font: string }) {
  const { locale } = useLocale();
  const copy = webinarCopy[locale];
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [failure, setFailure] = useState<Failure | null>(null);
  const [ended, setEnded] = useState(false);
  const doneHeading = useRef<HTMLHeadingElement>(null);
  const submitButton = useRef<HTMLButtonElement>(null);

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
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setFailure(null);
    try {
      const response = await fetch("/api/webinar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          companyName: data.get("companyName"),
          companyRole: data.get("companyRole"),
          locale,
          website: data.get("website"),
          marketing: data.get("marketing") === "on",
        }),
      });
      const result = await response.json().catch(() => null);
      if (response.ok && result?.ok === true) return setStatus("done");
      if (result?.field === "email" || result?.field === "name") {
        setFailure({ key: result.field, field: result.field });
        form.querySelector<HTMLInputElement>(`[name="${result.field}"]`)?.focus();
      } else if (result?.field === "company") {
        setFailure({ key: "company" });
        const details = form.querySelector("details");
        if (details) details.open = true;
        form.querySelector<HTMLInputElement>('[name="companyName"]')?.focus();
      } else if (response.status === 410) {
        setEnded(true);
      } else {
        setFailure({ key: response.status === 429 ? "rateLimited" : "unsaved" });
      }
    } catch {
      setFailure({ key: "offline" });
    }
    setStatus("idle");
  }

  if (status === "done") {
    return (
      <div className={`${styles.card} ${styles.invitation}`}>
        <span id="registered" className={styles.registered}><Check size={21} aria-hidden />{copy.done.registered}</span>
        <TelegramPlane />
        <h2 ref={doneHeading} tabIndex={-1} aria-labelledby="registered invitation-title">
          <span id="invitation-title">{copy.done.heading}<br />{copy.done.channel}</span>
        </h2>
        <p>{copy.done.text}</p>
        <a className={styles.primary} href={WEBINAR.telegram}><Send size={18} aria-hidden />{copy.joinTelegram}</a>
        <div className={styles.row}>
          <a className={styles.secondary} href={calendarUrl(copy)} target="_blank" rel="noopener"><CalendarPlus size={16} aria-hidden />{copy.done.calendar}</a>
          <a className={styles.secondary} href={inviteUrl(copy)} target="_blank" rel="noopener"><Share2 size={16} aria-hidden />{copy.done.invite}</a>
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
    <form className={styles.card} onSubmit={submit} aria-labelledby="registration-title" aria-busy={status === "sending"}
      onInvalid={(event) => {
        const input = event.target;
        if (!(input instanceof HTMLInputElement) || (input.name !== "name" && input.name !== "email")) return;
        event.preventDefault();
        if (input === input.form?.querySelector(":invalid")) {
          setFailure({ key: input.name, field: input.name });
          input.focus();
        }
      }}>
      <div className={styles.formHeader}>
        <h2 id="registration-title">{copy.form.title}</h2>
        <p>
          <span><Send size={16} aria-hidden />{copy.form.channel}</span>
          <span><Clock3 size={16} aria-hidden />{copy.form.duration}</span>
        </p>
      </div>
      <div className={styles.fields}>
        <label className={styles.field}>
          {copy.form.name}
          <UserRound size={18} aria-hidden />
          <input name="name" type="text" autoComplete="name" required minLength={2} maxLength={100} placeholder={copy.form.nameHint}
            onChange={() => failure?.field === "name" && setFailure(null)}
            aria-invalid={failure?.field === "name"} aria-describedby={failure?.field === "name" ? "webinar-error" : undefined} />
          <Check className={styles.valid} size={18} aria-hidden />
        </label>
        <label className={styles.field}>
          {copy.form.email}
          <Mail size={18} aria-hidden />
          <input name="email" type="email" dir="ltr" autoComplete="email" required maxLength={254} placeholder="you@example.com"
            onChange={() => failure?.field === "email" && setFailure(null)}
            aria-invalid={failure?.field === "email"} aria-describedby={failure?.field === "email" ? "webinar-error" : undefined} />
          <Check className={styles.valid} size={18} aria-hidden />
        </label>
      </div>
      <details className={styles.company}>
        <summary><Plus size={16} aria-hidden />{copy.form.details} <small>{copy.form.optional}</small></summary>
        <div>
          <div className={styles.companyFields}>
            <label>{copy.form.company}
              <input name="companyName" autoComplete="organization" dir="auto" maxLength={120}
                onChange={() => failure?.key === "company" && setFailure(null)} />
            </label>
            <label>{copy.form.role}
              <select name="companyRole" defaultValue="" onChange={() => failure?.key === "company" && setFailure(null)}>
                <option value="">{copy.form.selectRole}</option>
                {companyRoles.map(role => <option key={role} value={role}>{copy.form.roles[role]}</option>)}
              </select>
            </label>
          </div>
        </div>
      </details>
      <div className={styles.trap} aria-hidden="true">
        <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <label className={styles.consent}>
        <input name="marketing" type="checkbox" />
        <span>{MARKETING_CONSENT_TEXT[locale]} <span className={styles.optional}>{copy.form.optional}</span></span>
      </label>
      <button ref={submitButton} className={styles.primary} type="submit" disabled={status === "sending"}>
        {status === "sending"
          ? <><LoaderCircle className={styles.spinner} size={18} aria-hidden />{copy.form.sending}</>
          : <>{copy.registerFree}<ArrowRight className={styles.arrow} size={18} aria-hidden /></>}
      </button>
      {failure && (
        <RegistrationNotice font={font} error={failure.key} onDismiss={() => {
          setFailure(null);
          submitButton.current?.focus({ preventScroll: true });
        }} />
      )}
      <p className={styles.small}>
        <LockKeyhole size={14} aria-hidden />{copy.form.privacy}
      </p>
    </form>
  );
}
