import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useLocale } from "../../lib/locale-context";
import { WEBINAR } from "../../lib/webinar";
import { webinarCopy, type WebinarCopy } from "./copy";
import styles from "./webinar.module.css";

type Props = {
  font: string;
  error: keyof WebinarCopy["errors"];
  onDismiss: () => void;
};

// Mounted only after a client action. The portal keeps the toast outside the glass card.
export function RegistrationNotice({ font, error, onDismiss }: Props) {
  const { locale } = useLocale();
  const { notice, errors } = webinarCopy[locale];
  const retry = error === "offline" || error === "unsaved";
  const title = retry ? errors[error]
    : error === "rateLimited" ? notice.wait : notice.check;

  useEffect(() => {
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") onDismiss();
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [onDismiss]);

  return createPortal(
    <div className={`${styles.toast} ${font}`} dir={locale === "ar" ? "rtl" : "ltr"}
      data-kind="error">
      <span className={styles.badge} aria-hidden>!</span>
      <div role="alert" id="webinar-error" aria-atomic="true">
        <strong>{title}</strong>
        <div>{retry
          ? <>{notice.retry}<a href={WEBINAR.telegram}>{notice.telegram}</a>.</>
          : errors[error]}</div>
      </div>
      <button type="button" aria-label={notice.close} onClick={onDismiss}>
        <X size={17} aria-hidden />
      </button>
    </div>,
    document.body,
  );
}
