import Link from 'next/link';
import { ArrowRightIcon, LayersIcon, NetworkIcon } from 'lucide-react';
import { EditorialBackdrop } from '@/components/marketing/editorial-backdrop';
import { Container } from '@/components/marketing/container';
import { AuditForm } from '@/components/audit/audit-form';
import { Button } from '@/components/ui/button';
import { homepageCopy } from '@/data/homepage';
import { heroCopy } from '@/data/hero';
import { localizedSite } from '@/data/localized';
import type { Locale } from '@/lib/locale';

const benefitIcons = [LayersIcon, NetworkIcon];

export function HeroSection({ locale }: { locale: Locale }) {
	const copy = homepageCopy[locale];
	const hero = heroCopy[locale];
	const labels = localizedSite[locale];
	return (
		<header
			data-analytics-section='hero'
			className='relative isolate overflow-hidden border-b border-border/70 bg-hero-glow'
		>
			<EditorialBackdrop />
			<Container className='relative grid gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:py-20 xl:gap-24'>
				<div className='min-w-0'>
					<div className='max-w-xl'>
						<p className='text-xs font-medium tracking-[0.08em] text-muted-foreground uppercase'>
							{hero.eyebrow}
						</p>
						<h1 className='mt-5 text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.12] font-semibold tracking-[-0.045em] text-balance'>
							{copy.title}{' '}
							<span className='block text-brand-readable'>{copy.accent}</span>
						</h1>
						<p className='mt-6 max-w-[30rem] text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8'>
							{hero.description}
						</p>
					</div>
					<div className='mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6'>
						<Button
							className='min-h-12 w-full rounded-none px-5 text-sm sm:w-auto'
							render={<Link href={labels.primaryCTA.href} />}
						>
							{labels.primaryCTA.label}
							<ArrowRightIcon className='ms-2 size-4 rtl-flip' aria-hidden />
						</Button>
						<Link
							href={labels.secondaryCTA.href}
							className='inline-flex min-h-12 items-center gap-2 rounded-none text-sm font-medium text-muted-foreground underline decoration-transparent underline-offset-4 outline-none transition-colors hover:text-foreground hover:decoration-current focus-visible:ring-3 focus-visible:ring-ring/50'
						>
							{labels.secondaryCTA.label}
							<ArrowRightIcon className='size-4 rtl-flip' aria-hidden />
						</Link>
					</div>
					<ul
						className='mt-10 grid gap-6 sm:grid-cols-2 sm:gap-5 lg:mt-12'
						aria-label={hero.benefitsLabel}
					>
						{hero.benefits.map((benefit, index) => {
							const Icon = benefitIcons[index];
							return (
								<li key={benefit.title} className='flex items-start gap-3'>
									<span className='flex size-9 shrink-0 items-center justify-center rounded-none bg-muted/60 text-muted-foreground'>
										<Icon aria-hidden className='size-4' />
									</span>
									<div className='min-w-0'>
										<p className='text-sm leading-5 font-medium'>
											{benefit.title}
										</p>
										<p className='mt-1.5 max-w-60 text-xs leading-5 text-muted-foreground'>
											{benefit.description}
										</p>
									</div>
								</li>
							);
						})}
					</ul>
				</div>
				<div
					id='hero-audit'
					className='min-w-0 scroll-mt-24'
					data-analytics-section='platform_audit'
				>
					<AuditForm compact />
				</div>
			</Container>
		</header>
	);
}
