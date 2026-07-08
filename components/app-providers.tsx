'use client';

import * as React from 'react';

import { LocaleProvider } from '@/lib/locale-context';
import type { Locale } from '@/lib/locale';
import { ThemeProvider } from '@/lib/theme-context';
import type { ThemePreference } from '@/lib/theme';

export function AppProviders({
	children,
	initialLocale,
	initialTheme,
}: {
	children: React.ReactNode;
	initialLocale: Locale;
	initialTheme: ThemePreference;
}) {
	return (
		<ThemeProvider initialTheme={initialTheme}>
			<LocaleProvider initialLocale={initialLocale}>{children}</LocaleProvider>
		</ThemeProvider>
	);
}
