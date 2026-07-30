import Link from 'next/link';
import { ArrowRightIcon, CheckIcon } from 'lucide-react';

import { Container } from '@/components/marketing/container';
import { Eyebrow } from '@/components/marketing/section-heading';
import { Button } from '@/components/ui/button';
import { funnelCopy } from '@/data/funnel';
import { localizedSite } from '@/data/localized';
import type { Locale } from '@/lib/locale';

type HeroSectionProps = {
	eyebrow?: string;
	/** Accepts markup so a single phrase can carry the serif accent. */
	title: React.ReactNode;
	description: string;
	locale: Locale;
};

export function HeroSection({
	eyebrow,
	title,
	description,
	locale,
}: HeroSectionProps) {
	const cta = localizedSite[locale];
	const audit = funnelCopy[locale].heroAudit;

	return (
		<header className='relative overflow-hidden border-b border-border/60 bg-hero-glow'>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-0 bg-grid-lines mask-fade-radial'
			/>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent'
			/>
			<Container className='relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[minmax(0,7fr)_minmax(19rem,4fr)] lg:gap-20 lg:py-24'>
				<div className='max-w-3xl'>
					{eyebrow ? (
						<div className='animate-rise'>
							<Eyebrow>{eyebrow}</Eyebrow>
						</div>
					) : null}
					<h1 className='animate-rise animate-rise-delay-1 mt-5 text-4xl leading-[1.08] font-semibold tracking-tight text-balance md:text-5xl xl:text-6xl'>
						{title}
					</h1>
					<p className='animate-rise animate-rise-delay-2 mt-6 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8'>
						{description}
					</p>
					<div className='animate-rise animate-rise-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center'>
						<Button
							size='lg'
							className='h-12 px-6 text-sm font-semibold'
							render={<Link href={cta.primaryCTA.href} />}>
							{cta.primaryCTA.label}
							<ArrowRightIcon
								data-icon='inline-end'
								className='rtl-flip'
							/>
						</Button>
						<Button
							size='lg'
							variant='ghost'
							className='h-12 px-5 text-sm font-medium text-muted-foreground hover:text-foreground'
							render={<Link href={cta.secondaryCTA.href} />}>
							{cta.secondaryCTA.label}
						</Button>
					</div>
				</div>

				<aside className='animate-rise animate-rise-delay-2 border-s border-border/70 ps-6 md:ps-8'>
					<p className='text-xs font-semibold tracking-[0.14em] text-primary uppercase'>
						{audit.eyebrow}
					</p>
					<h2 className='mt-3 text-lg font-semibold tracking-tight'>
						{audit.title}
					</h2>
					<ul className='mt-5 space-y-3'>
						{audit.points.map((point) => (
							<li
								key={point}
								className='flex items-start gap-3 text-sm leading-6 text-secondary-foreground'>
								<CheckIcon
									className='mt-1 size-4 shrink-0 text-accent-teal'
									aria-hidden
								/>
								{point}
							</li>
						))}
					</ul>
				</aside>
			</Container>
		</header>
	);
}
