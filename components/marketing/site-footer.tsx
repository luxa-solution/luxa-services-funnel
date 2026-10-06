'use client';

import Image from 'next/image';
import Link from 'next/link';

import { funnelCopy, funnelNavigation } from '@/data/funnel';
import { localizedSite } from '@/data/localized';
import { mailtoHref, site } from '@/data/site';
import { useLocale } from '@/lib/locale-context';

export function SiteFooter() {
	const { locale } = useLocale();
	const navigation = funnelNavigation[locale].footer;
	const copy = funnelCopy[locale].footer;
	const siteCopy = localizedSite[locale];

	return (
		<footer className='border-t border-border/70'>
			<div className='mx-auto w-full max-w-7xl px-6 py-10 md:py-12'>
				<div className='flex flex-col gap-8 md:flex-row md:items-start md:justify-between'>
					<div className='max-w-sm'>
						<Link
							href='/'
							className='inline-flex items-center gap-2.5 rounded-none text-lg font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50'>
							<span
								aria-hidden
								className='relative inline-flex size-8 overflow-hidden rounded-none bg-black ring-1 ring-primary/25 ring-inset'>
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
						<p className='mt-3 text-sm leading-6 text-muted-foreground'>
							{copy.description}
						</p>
					</div>

					<nav aria-label={copy.navigationLabel}>
						<ul className='flex max-w-md flex-wrap gap-x-6 gap-y-3'>
							{navigation.map((item) => (
								<li key={item.href}>
									<Link
										href={item.href}
										className='rounded-none text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50'>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>
				</div>

				<div className='mt-8 flex flex-col gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between'>
					<p>
						&copy; {new Date().getFullYear()} {site.name}.{' '}
						{siteCopy.copyrightSuffix}
					</p>
					<a
						href={mailtoHref}
						className='w-fit rounded-none outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50'>
						{site.contact.email}
					</a>
				</div>
			</div>
		</footer>
	);
}
