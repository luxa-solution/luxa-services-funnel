import { StructuredData } from '@/components/marketing/structured-data';
import { organisationSchema } from '@/lib/seo';
import type { Metadata } from 'next';
import {
	Geist_Mono,
	Dancing_Script,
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
 * Display accent only, short cursive phrases inside headings, small editorial
 * marks. Never body copy, forms, nav, or dense UI.
 */
const dancingScript = Dancing_Script({
	variable: '--font-dancing-script',
	subsets: ['latin'],
	weight: '600',
	preload: false,
});

export const metadata: Metadata = {
	metadataBase: new URL(site.url),
	title: {
		default: 'Luxa | Custom Business Systems',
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
		title: 'Luxa | Custom Business Systems',
		description: site.description,
	},
	icons: {
		icon: '/favicon.ico',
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
			className={`${jakartaSans.variable} ${geistMono.variable} ${dancingScript.variable} ${resolvedTheme === 'dark' ? 'dark' : ''} h-full antialiased`}
		>
			<body className='flex min-h-full flex-col'>
				<a
					href='#main-content'
					className='sr-only focus:not-sr-only focus:fixed focus:start-2 focus:top-2 focus:z-50 focus:bg-background focus:p-4'
				>
					Skip to content
				</a>
				<StructuredData data={organisationSchema} />
				<AppProviders initialLocale={locale} initialTheme={theme}>
					<MarketingNavbar />
					<main id='main-content' className='flex-1'>
						{children}
					</main>
					<SiteFooter />
				</AppProviders>
			</body>
		</html>
	);
}
