export const WEBINAR = {
  title: "Uncovering the Marketing Secret of Winning Brands",
  // 8:30 PM West Africa Time (UTC+1), 45 minutes
  startsAt: Date.UTC(2027, 0, 15, 19, 30),
  endsAt: Date.UTC(2027, 0, 15, 20, 15),
  telegram: "https://t.me/luxasolutions",
  url: "https://www.luxasolution.com/webinar",
} as const;

/** Saved with each registration, so you can prove what the person agreed to. */
export const MARKETING_CONSENT_TEXT =
  "Luxa may also send me business tips and offers by email. I can stop them at any time.";

export type Registration = {
  name: string;
  email: string;
  marketingConsent: boolean;
  marketingConsentText: string | null;
  source: "webinar-2027-01-15";
  registeredAt: string;
};

/** Trims and lowercases, so the same address is always saved the same way. */
export function normaliseEmail(input: string): string | null {
  const value = input.trim().toLowerCase();
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : null;
}
