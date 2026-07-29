'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import {
	LanguagesIcon,
	MoonIcon,
	SunIcon,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { locales, type Locale } from '@/lib/locale';
import { useLocale } from '@/lib/locale-context';
import { useTheme } from '@/lib/theme-context';
import { cn } from '@/lib/utils';
import { getAnalyticsContext } from '@/lib/analytics/context';
import { trackAnalyticsEvent } from '@/lib/analytics/client';

const labels = {
	en: {
		language: 'Language',
		theme: 'Theme',
		system: 'System',
		light: 'Light',
		dark: 'Dark',
		switchTo: 'Switch to',
	},
	ar: {
		language: 'اللغة',
		theme: 'المظهر',
		system: 'النظام',
		light: 'فاتح',
		dark: 'داكن',
		switchTo: 'التبديل إلى',
	},
} as const;

export function ExperienceControls({ className }: { className?: string }) {
	const router = useRouter();
	const { locale, setLocale } = useLocale();
	const { theme, resolvedTheme, setTheme } = useTheme();
	const [isPending, startTransition] = React.useTransition();
	const copy = labels[locale];

	function handleLocaleChange(nextLocale: Locale) {
		if (nextLocale !== locale) {
			trackAnalyticsEvent('language_changed', {
				...getAnalyticsContext(locale, resolvedTheme),
				from: locale,
				to: nextLocale,
			});
		}
		setLocale(nextLocale);
		startTransition(() => {
			router.refresh();
		});
	}

	function handleThemeChange() {
		const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark';

		trackAnalyticsEvent('theme_changed', {
			...getAnalyticsContext(locale, resolvedTheme),
			from: theme,
			to: nextTheme,
		});
		setTheme(nextTheme);
	}

	const nextLocale: Locale = locale === 'en' ? 'ar' : 'en';
	const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark';

	return (
		<div
			className={cn('flex items-center gap-1.5', className)}
			role='group'
			aria-label={`${copy.language} / ${copy.theme}`}>
			<Button
				type='button'
				variant='outline'
				aria-label={`${copy.switchTo} ${locales[nextLocale].nativeName}`}
				title={`${copy.switchTo} ${locales[nextLocale].nativeName}`}
				aria-busy={isPending}
				disabled={isPending}
				onClick={() => handleLocaleChange(nextLocale)}
				className='motion-toggle h-11 min-w-11 gap-2 bg-background/80 px-3'>
				<LanguagesIcon aria-hidden />
				<span className='text-xs font-semibold'>
					{locales[locale].shortLabel}
				</span>
			</Button>

			<Button
				type='button'
				variant='outline'
				role='switch'
				aria-checked={resolvedTheme === 'dark'}
				aria-label={`${copy.switchTo} ${copy[nextTheme]} ${copy.theme.toLowerCase()}`}
				title={`${copy.switchTo} ${copy[nextTheme]}`}
				onClick={handleThemeChange}
				className='motion-toggle size-11 bg-background/80'>
				<span
					key={resolvedTheme}
					className='control-icon-swap'>
					{resolvedTheme === 'dark' ? (
						<MoonIcon aria-hidden />
					) : (
						<SunIcon aria-hidden />
					)}
				</span>
			</Button>
		</div>
	);
}
