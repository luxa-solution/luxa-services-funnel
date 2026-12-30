"use client";

import { useTransition } from "react";
import { Globe2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { trackAnalyticsEvent } from "../../lib/analytics/client";
import { getAnalyticsContext } from "../../lib/analytics/context";
import { locales, type Locale } from "../../lib/locale";
import { useLocale } from "../../lib/locale-context";
import { useTheme } from "../../lib/theme-context";
import styles from "./webinar.module.css";

/** Shares the main site's language setting, so the choice carries across. */
export function LanguageToggle() {
  const router = useRouter();
  const { locale, setLocale } = useLocale();
  const { resolvedTheme } = useTheme();
  const [pending, startTransition] = useTransition();
  const next: Locale = locale === "en" ? "ar" : "en";

  function change() {
    trackAnalyticsEvent("language_changed", { ...getAnalyticsContext(locale, resolvedTheme), from: locale, to: next });
    setLocale(next);
    startTransition(() => router.refresh());
  }

  return (
    <button type="button" lang={next} className={styles.language} onClick={change} disabled={pending} aria-busy={pending}>
      <Globe2 size={16} aria-hidden />{locales[next].nativeName}
    </button>
  );
}
