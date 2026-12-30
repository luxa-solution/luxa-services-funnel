'use client';

import * as React from 'react';

import { LocaleProvider } from '@/lib/locale-context';
import type { Locale } from '@/lib/locale';
import { ThemeProvider } from '@/lib/theme-context';
import type { ThemePreference } from '@/lib/theme';
import { SiteMotion } from '@/components/motion/site-motion';
import { UmamiAnalytics } from '@/components/analytics/umami-analytics';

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
			<LocaleProvider initialLocale={initialLocale}>{children}<UmamiAnalytics /><SiteMotion /></LocaleProvider>
		</ThemeProvider>
	);
}
