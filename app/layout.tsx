import { StructuredData } from '@/components/marketing/structured-data';
import { organisationSchema } from '@/lib/seo';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import localFont from 'next/font/local';
import { AppProviders } from '@/components/app-providers';
import { MarketingNavbar } from '@/components/marketing/marketing-navbar';
import { SiteFooter } from '@/components/marketing/site-footer';
import { site } from '@/data/site';
import { getLocaleConfig } from '@/lib/locale';
import { getServerLocale } from '@/lib/locale-server';
import { getInitialResolvedTheme } from '@/lib/theme';
import { getServerTheme } from '@/lib/theme-server';
import './globals.css';

const geist = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

const breathine = localFont({
	src: './fonts/Breathine.woff2',
	variable: '--font-breathine',
	weight: '400',
	style: 'normal',
	display: 'swap',
	adjustFontFallback: false,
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
			className={`${geist.variable} ${geistMono.variable} ${breathine.variable} ${resolvedTheme === 'dark' ? 'dark' : ''} h-full antialiased`}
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
