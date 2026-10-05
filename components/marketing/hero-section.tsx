import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';
import { EditorialBackdrop } from './editorial-backdrop';
import { Container } from './container';
import { Button } from '@/components/ui/button';
import { heroCopy } from '@/data/hero';
import { funnelImprovements } from '@/data/funnel-improvements';
import { localizedSite } from '@/data/localized';
import type { Locale } from '@/lib/locale';

export function HeroSection({ locale }: { locale: Locale }) {
	const copy = funnelImprovements[locale],
		hero = heroCopy[locale],
		labels = localizedSite[locale];
	return (
		<header
			data-analytics-section='hero'
			className='relative isolate overflow-hidden border-b border-border/70'
		>
			<EditorialBackdrop />
			<Container className='relative py-16 md:py-24 lg:py-24'>
				<p className='vh-eyebrow'>{hero.eyebrow}</p>
				<h1 className='vh-page-title mt-6 max-w-4xl'>{copy.heroTitle}</h1>
				<p className='vh-supporting mt-6 max-w-2xl'>{copy.heroDescription}</p>
				<div className='mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8'>
					<Button
						className='min-h-12 w-full px-6 text-sm sm:w-auto'
						render={<Link href={labels.primaryCTA.href} />}
					>
						{labels.primaryCTA.label}
						<ArrowRightIcon className='rtl-flip' aria-hidden />
					</Button>
					<Link
						href='#selected-work'
						className='inline-flex min-h-12 items-center gap-2 text-sm font-medium text-muted-foreground underline underline-offset-4'
					>
						{labels.secondaryCTA.label}
						<ArrowRightIcon className='size-4 rtl-flip' aria-hidden />
					</Link>
				</div>
				<p className='mt-6 max-w-xl text-sm leading-7 text-muted-foreground'>
					{copy.heroNote}
				</p>
			</Container>
		</header>
	);
}
