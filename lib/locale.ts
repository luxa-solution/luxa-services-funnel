export const LOCALE_COOKIE = 'luxa-locale';

export const locales = {
	en: {
		label: 'English',
		shortLabel: 'EN',
		nativeName: 'English',
		lang: 'en',
		dir: 'ltr',
	},
	ar: {
		label: 'Arabic',
		shortLabel: 'AR',
		nativeName: 'العربية',
		lang: 'ar',
		dir: 'rtl',
	},
} as const;

export type Locale = keyof typeof locales;
export type Direction = (typeof locales)[Locale]['dir'];

export function resolveLocale(locale?: string | null): Locale {
	return locale === 'ar' ? 'ar' : 'en';
}

export function getLocaleConfig(locale: Locale) {
	return locales[locale];
}
