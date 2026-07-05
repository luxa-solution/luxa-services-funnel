import type { Metadata } from 'next';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import { MarketingNavbar } from '@/components/marketing/marketing-navbar';
import { SiteFooter } from '@/components/marketing/site-footer';
import { site } from '@/data/site';
import './globals.css';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

/**
 * Display accent only — italic serif words inside headings, small editorial
 * marks. Never body copy, forms, nav, or dense UI.
 */
const instrumentSerif = Instrument_Serif({
	variable: '--font-instrument-serif',
	subsets: ['latin'],
	weight: '400',
	style: ['normal', 'italic'],
});

export const metadata: Metadata = {
	title: {
		default: 'Luxa | Bespoke Business Systems, Shaped for Control',
		template: '%s | Luxa',
	},
	description: site.description,
	icons: {
		icon: '/favicon.ico',
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang='en'
			className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} dark h-full antialiased`}>
			<body className='flex min-h-full flex-col'>
				<MarketingNavbar />
				<main className='flex-1'>{children}</main>
				<SiteFooter />
			</body>
		</html>
	);
}
