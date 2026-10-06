'use client';

import * as React from 'react';

import {
	LOCALE_COOKIE,
	getLocaleConfig,
	type Locale,
	resolveLocale,
} from '@/lib/locale';

type LocaleContextValue = {
	locale: Locale;
	dir: 'ltr' | 'rtl';
	setLocale: (locale: Locale) => void;
};

const LocaleContext = React.createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
	children,
	initialLocale,
}: {
	children: React.ReactNode;
	initialLocale: Locale;
}) {
	const [locale, setLocaleState] = React.useState<Locale>(
		resolveLocale(initialLocale),
	);
	const config = getLocaleConfig(locale);

	React.useEffect(() => {
		const html = document.documentElement;
		html.lang = config.lang;
		html.dir = config.dir;
		html.dataset.locale = locale;
		document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
	}, [config.dir, config.lang, locale]);

	const setLocale = React.useCallback((nextLocale: Locale) => {
		setLocaleState(resolveLocale(nextLocale));
	}, []);

	const value = React.useMemo<LocaleContextValue>(
		() => ({
			locale,
			dir: config.dir,
			setLocale,
		}),
		[config.dir, locale, setLocale],
	);

	return (
		<LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
	);
}

export function useLocale() {
	const context = React.useContext(LocaleContext);

	if (!context) {
		throw new Error('useLocale must be used within LocaleProvider');
	}

	return context;
}
