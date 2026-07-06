import type { Metadata } from 'next';
import {
	Geist_Mono,
	Instrument_Serif,
	Plus_Jakarta_Sans,
} from 'next/font/google';
import { MarketingNavbar } from '@/components/marketing/marketing-navbar';
import { SiteFooter } from '@/components/marketing/site-footer';
import { site } from '@/data/site';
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
	title: {
		default: 'Luxa | Operate with Clarity. Scale with Control.',
		template: '%s | Luxa',
	},
	description: site.description,
	icons: {
		icon: '/icon.svg',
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
			className={`${jakartaSans.variable} ${geistMono.variable} ${instrumentSerif.variable} dark h-full antialiased`}>
			<body className='flex min-h-full flex-col'>
				<MarketingNavbar />
				<main className='flex-1'>{children}</main>
				<SiteFooter />
			</body>
		</html>
	);
}
