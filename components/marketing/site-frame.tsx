'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

import { MarketingNavbar } from '@/components/marketing/marketing-navbar';
import { SiteFooter } from '@/components/marketing/site-footer';

/** Adds the site header and footer, except on /webinar, which has its own. */
export function SiteFrame({ children }: { children: ReactNode }) {
	if (usePathname() === '/webinar') {
		// The page is English only, so it stays left-to-right in every locale.
		return (
			<div id='main-content' lang='en' dir='ltr' className='flex-1'>
				{children}
			</div>
		);
	}

	return (
		<>
			<MarketingNavbar />
			<main id='main-content' className='flex-1'>
				{children}
			</main>
			<SiteFooter />
		</>
	);
}
