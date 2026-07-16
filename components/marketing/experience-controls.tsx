'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import {
	CheckIcon,
	LanguagesIcon,
	MonitorIcon,
	MoonIcon,
	SunIcon,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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
	},
	ar: {
		language: 'اللغة',
		theme: 'المظهر',
		system: 'النظام',
		light: 'فاتح',
		dark: 'داكن',
	},
} as const;

const themeItems = [
	{ value: 'system', icon: MonitorIcon },
	{ value: 'light', icon: SunIcon },
	{ value: 'dark', icon: MoonIcon },
] as const;

export function ExperienceControls({ className }: { className?: string }) {
	const router = useRouter();
	const { locale, setLocale } = useLocale();
	const { theme, setTheme } = useTheme();
	const [isPending, startTransition] = React.useTransition();
	const copy = labels[locale];
	const activeTheme = theme;

	function handleLocaleChange(nextLocale: Locale) {
		if (nextLocale !== locale) trackAnalyticsEvent('language_changed', { ...getAnalyticsContext(locale, theme === 'light' ? 'light' : 'dark'), from: locale, to: nextLocale });
		setLocale(nextLocale);
		startTransition(() => {
			router.refresh();
		});
	}

	return (
		<div
			className={cn('flex items-center gap-1.5', className)}
			aria-label={`${copy.language} / ${copy.theme}`}>
			<DropdownMenu>
				<DropdownMenuTrigger
					render={
						<Button
							variant='outline'
							size='icon-lg'
							aria-label={copy.language}
							className='motion-toggle bg-background/55'
						/>
					}>
					<span className='control-icon-swap'>
						<LanguagesIcon aria-hidden />
					</span>
				</DropdownMenuTrigger>
				<DropdownMenuContent
					align='end'
					className='w-40 p-1.5'>
					{(Object.keys(locales) as Locale[]).map((itemLocale) => (
						<DropdownMenuItem
							key={itemLocale}
							onClick={() => handleLocaleChange(itemLocale)}
							className='motion-menu-item justify-between rounded-md px-2.5 py-2'>
							<span className='flex items-center gap-2'>
								<span className='text-[10px] font-semibold text-muted-foreground'>
									{locales[itemLocale].shortLabel}
								</span>
								<span>{locales[itemLocale].nativeName}</span>
							</span>
							{locale === itemLocale ? (
								<CheckIcon
									className='selected-check size-3.5 text-primary'
									aria-hidden
								/>
							) : null}
						</DropdownMenuItem>
					))}
					{isPending ? (
						<p className='px-2.5 py-1 text-[10px] text-muted-foreground'>
							{locale === 'ar' ? 'جار التحديث...' : 'Refreshing...'}
						</p>
					) : null}
				</DropdownMenuContent>
			</DropdownMenu>

			<DropdownMenu>
				<DropdownMenuTrigger
					render={
						<Button
							variant='outline'
							size='icon-lg'
							aria-label={copy.theme}
							className='motion-toggle bg-background/55'
						/>
					}>
					<span
						key={activeTheme}
						className='control-icon-swap'>
						{activeTheme === 'light' ? (
							<SunIcon aria-hidden />
						) : activeTheme === 'dark' ? (
							<MoonIcon aria-hidden />
						) : (
							<MonitorIcon aria-hidden />
						)}
					</span>
				</DropdownMenuTrigger>
				<DropdownMenuContent
					align='end'
					className='w-36 p-1.5'>
					{themeItems.map((item) => {
						const Icon = item.icon;
						return (
							<DropdownMenuItem
								key={item.value}
								onClick={() => {
									if (item.value !== theme) trackAnalyticsEvent('theme_changed', { ...getAnalyticsContext(locale, theme === 'light' ? 'light' : 'dark'), from: theme, to: item.value });
									setTheme(item.value);
								}}
								className='motion-menu-item justify-between rounded-md px-2.5 py-2'>
								<span className='flex items-center gap-2'>
									<Icon
										className='size-3.5 text-muted-foreground'
										aria-hidden
									/>
									<span>{copy[item.value]}</span>
								</span>
								{activeTheme === item.value ? (
									<CheckIcon
										className='selected-check size-3.5 text-primary'
										aria-hidden
									/>
								) : null}
							</DropdownMenuItem>
						);
					})}
				</DropdownMenuContent>
			</DropdownMenu>
		</div>
	);
}
