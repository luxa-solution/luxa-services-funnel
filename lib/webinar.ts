import type { Locale } from "./locale";

export const WEBINAR = {
  title: "Uncovering the Marketing Secret of Winning Brands",
  // 8:30 PM West Africa Time (UTC+1), 45 minutes
  startsAt: Date.UTC(2027, 0, 15, 19, 30),
  endsAt: Date.UTC(2027, 0, 15, 20, 15),
  whatsapp: "https://whatsapp.com/channel/0029Vb6lnPZ17EmpPBfjY60N",
  url: "https://www.luxasolution.com/webinar",
} as const;

/** Saved with each registration, so you can prove what the person agreed to. */
export const MARKETING_CONSENT_TEXT: Record<Locale, string> = {
  en: "Luxa may also send me business tips and offers by email. I can stop them at any time.",
  ar: "يمكن لـ Luxa أيضاً أن ترسل إليّ نصائح وعروضاً للأعمال عبر البريد الإلكتروني. ويمكنني إيقافها في أي وقت.",
};

export const companyRoles = ["owner", "manager", "team_member", "self_employed", "student", "other"] as const;

export type Registration = {
  companyName?: string;
  companyRole?: string;
  name: string;
  email: string;
  locale: Locale; // the language the person registered in
  marketingConsent: boolean;
  marketingConsentText: string | null;
  source: "webinar-2027-01-15";
};

/** Whole units until the start, counting the current second. */
export function timeLeft(now: number) {
  const total = Math.max(0, Math.ceil((WEBINAR.startsAt - now) / 1000));
  return {
    days: Math.floor(total / 86_400),
    hours: Math.floor(total / 3600) % 24,
    minutes: Math.floor(total / 60) % 60,
    seconds: total % 60,
  };
}

/** Trims and lowercases, so the same address is always saved the same way. */
export function normaliseEmail(input: string): string | null {
  const value = input.trim().toLowerCase();
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : null;
}
