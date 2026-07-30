import type { Metadata } from 'next';
import {
	Geist_Mono,
	Instrument_Serif,
	Plus_Jakarta_Sans,
} from 'next/font/google';
import { AppProviders } from '@/components/app-providers';
import { MarketingNavbar } from '@/components/marketing/marketing-navbar';
import { SiteFooter } from '@/components/marketing/site-footer';
import { site } from '@/data/site';
import { getLocaleConfig } from '@/lib/locale';
import { getServerLocale } from '@/lib/locale-server';
import { getInitialResolvedTheme } from '@/lib/theme';
import { getServerTheme } from '@/lib/theme-server';
import './globals.css';

const jakartaSans = Plus_Jakarta_Sans({
	variable: '--font-jakarta-sans',
	subsets: ['latin'],
	weight: ['400', '500', '600', '700'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

/**
 * Display accent only, italic serif words inside headings, small editorial
 * marks. Never body copy, forms, nav, or dense UI.
 */
const instrumentSerif = Instrument_Serif({
	variable: '--font-instrument-serif',
	subsets: ['latin'],
	weight: '400',
	style: ['normal', 'italic'],
});

export const metadata: Metadata = {
	metadataBase: new URL(site.url),
	title: {
		default: 'Luxa | Custom Dashboards, LMS & Internal Systems',
		template: '%s | Luxa',
	},
	description: site.description,
	alternates: {
		canonical: '/',
	},
	openGraph: {
		type: 'website',
		url: '/',
		siteName: site.name,
		title: 'Luxa | Custom Dashboards, LMS & Internal Systems',
		description: site.description,
	},
	icons: {
		icon: '/icon.svg',
	},
};

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const locale = await getServerLocale();
	const theme = await getServerTheme();
	const localeConfig = getLocaleConfig(locale);
	const resolvedTheme = getInitialResolvedTheme(theme);

	return (
		<html
			data-scroll-behavior='smooth'
			lang={localeConfig.lang}
			dir={localeConfig.dir}
			suppressHydrationWarning
			data-theme-mode={theme}
			className={`${jakartaSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${resolvedTheme === 'dark' ? 'dark' : ''} h-full antialiased`}>
			<body className='flex min-h-full flex-col'>
				<AppProviders
					initialLocale={locale}
					initialTheme={theme}>
					<MarketingNavbar />
					<main className='flex-1'>{children}</main>
					<SiteFooter />
				</AppProviders>
			</body>
		</html>
	);
}
