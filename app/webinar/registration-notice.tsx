import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Check, X } from "lucide-react";
import { useLocale } from "../../lib/locale-context";
import { WEBINAR } from "../../lib/webinar";
import { webinarCopy, type WebinarCopy } from "./copy";
import styles from "./webinar.module.css";

type Props = {
  font: string;
  error?: keyof WebinarCopy["errors"];
  onDismiss?: () => void;
};

// Mounted only after a client action. The portal keeps the toast outside the glass card.
export function RegistrationNotice({ font, error, onDismiss }: Props) {
  const { locale } = useLocale();
  const { notice, errors } = webinarCopy[locale];
  const [closed, setClosed] = useState(false);
  const [paused, setPaused] = useState(false);
  const retry = error === "offline" || error === "unsaved";
  const title = !error ? notice.success : retry ? errors[error]
    : error === "rateLimited" ? notice.wait : notice.check;

  useEffect(() => {
    if (error || paused || closed) return;
    const timer = setTimeout(() => setClosed(true), 5000);
    return () => clearTimeout(timer);
  }, [error, paused, closed]);

  useEffect(() => {
    if (closed) return;
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setClosed(true);
        onDismiss?.();
      }
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [closed, onDismiss]);

  if (closed) return null;
  return createPortal(
    <div className={`${styles.toast} ${font}`} dir={locale === "ar" ? "rtl" : "ltr"}
      data-kind={error ? "error" : "success"}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <span className={styles.badge} aria-hidden>{error ? "!" : <Check size={23} strokeWidth={3} />}</span>
      <div role={error ? "alert" : "status"} id={error ? "webinar-error" : undefined} aria-atomic="true">
        <strong>{title}</strong>
        <div>{!error ? notice.next : retry
          ? <>{notice.retry}<a href={WEBINAR.telegram}>{notice.telegram}</a>.</>
          : errors[error]}</div>
      </div>
      <button type="button" aria-label={notice.close} onClick={() => { setClosed(true); onDismiss?.(); }}>
        <X size={17} aria-hidden />
      </button>
    </div>,
    document.body,
  );
}
