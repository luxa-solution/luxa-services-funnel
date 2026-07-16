'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRightIcon } from 'lucide-react';

import { localizedNavigation, localizedSite } from '@/data/localized';
import { mailtoHref, site } from '@/data/site';
import { useLocale } from '@/lib/locale-context';

export function SiteFooter() {
	const { locale } = useLocale();
	const footerGroups = localizedNavigation[locale].footerGroups;
	const copy = localizedSite[locale];
	const footerNavLabel = locale === 'ar' ? 'تنقل التذييل' : 'Footer navigation';

	return (
		<footer className='relative overflow-hidden border-t border-border/70 bg-card/30'>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-0 bg-dot-matrix mask-fade-b opacity-60'
			/>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/30 to-transparent'
			/>
			<div className='relative mx-auto w-full max-w-6xl px-6 py-14 md:py-16'>
				<div className='grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16'>
					{/* Positioning */}
					<div className='max-w-sm space-y-4'>
						<Link
							href='/'
							className='inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50 rounded-md'>
							<span
								aria-hidden
								className='bg-black relative inline-flex h-8 w-8 overflow-hidden rounded-lg ring-1 ring-primary/25 ring-inset'>
								<Image
									src='/images/luxa-logo.png'
									alt=''
									fill
									sizes='32px'
									className='object-contain p-1'
								/>
							</span>
							{site.name}
						</Link>
						<p className='text-sm leading-6 text-muted-foreground'>
							{copy.footerDescription}
						</p>
						<div className='space-y-2 text-sm'>
							<Link
								href={copy.primaryCTA.href}
								className='inline-flex items-center gap-1.5 font-semibold text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 rounded-md'>
								{copy.primaryCTA.label}
								<ArrowRightIcon
									className='rtl-flip size-4'
									aria-hidden
								/>
							</Link>
							<p>
								<a
									href={mailtoHref}
									className='text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 rounded-md'>
									{site.contact.email}
								</a>
							</p>
							<p>
								<a
									href={site.contact.calendlyUrl}
									target='_blank'
									rel='noopener noreferrer'
									className='text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 rounded-md'>
									{copy.scheduleCall}
								</a>
							</p>
						</div>
					</div>

					{/* Link groups */}
					<nav
						aria-label={footerNavLabel}
						className='grid grid-cols-2 gap-8 sm:grid-cols-3'>
						{footerGroups.map((group) => (
							<div key={group.label}>
								<p className='text-xs font-semibold tracking-[0.14em] text-secondary-foreground uppercase'>
									{group.label}
								</p>
								<ul className='mt-4 space-y-2.5'>
									{group.items.map((item) => (
										<li key={item.href}>
											<Link
												href={item.href}
												className='text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 rounded-md'>
												{item.label}
											</Link>
										</li>
									))}
								</ul>
							</div>
						))}
					</nav>
				</div>

				<div className='mt-12 flex flex-col gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between'>
					<p>
						&copy; {new Date().getFullYear()} {site.name}.{' '}
						{copy.copyrightSuffix}
					</p>
					<p>{copy.footerTagline}</p>
				</div>
			</div>
		</footer>
	);
}
