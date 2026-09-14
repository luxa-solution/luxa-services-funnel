import Image from 'next/image';
import Link from 'next/link';
import {
	ArrowRightIcon,
	LayersIcon,
	NetworkIcon,
	RouteIcon,
} from 'lucide-react';
import { Container } from '@/components/marketing/container';
import { AuditForm } from '@/components/audit/audit-form';
import { Button } from '@/components/ui/button';
import { homepageCopy } from '@/data/homepage';
import { heroCopy } from '@/data/hero';
import { localizedSite } from '@/data/localized';
import { getLocalizedCaseStudies } from '@/data/localized-marketing';
import type { Locale } from '@/lib/locale';

const benefitIcons = [LayersIcon, NetworkIcon, RouteIcon];

export function HeroSection({ locale }: { locale: Locale }) {
	const copy = homepageCopy[locale];
	const hero = heroCopy[locale];
	const labels = localizedSite[locale];
	const studies = getLocalizedCaseStudies(locale).filter((study) =>
		['luxa-growth-sales-workspace', 'rawdah-school-management-system'].includes(
			study.slug,
		),
	);
	return (
		<header
			data-analytics-section='hero'
			className='relative isolate overflow-hidden border-b border-border/60 bg-background'
		>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_35%,color-mix(in_oklch,var(--primary)_14%,transparent),transparent_65%)]'
			/>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-y-0 start-[58%] -z-10 hidden w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent lg:block'
			/>
			<Container>
				<div className='grid gap-10 pt-10 pb-10 sm:gap-14 sm:pt-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:pt-16 lg:pb-12'>
					<div className='min-w-0'>
						<p className='flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-brand-readable uppercase sm:text-[11px]'>
							<span aria-hidden className='h-px w-7 bg-brand-readable' />
							{hero.eyebrow}
						</p>
						<h1 className='mt-6 max-w-2xl text-[clamp(2.65rem,4.8vw,4.5rem)] leading-[1.09] font-semibold tracking-[-0.055em] text-balance'>
							{copy.title}
							<span
								className={`mt-1 block text-brand-readable ${locale === 'en' ? 'font-serif text-[1.22em] font-normal tracking-[-0.035em] italic' : ''}`}
							>
								{copy.accent}
							</span>
						</h1>
						<p className='mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8'>
							{hero.description}
						</p>
						<div className='mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap'>
							<Button
								className='min-h-13 rounded-lg px-5 text-sm shadow-[0_8px_30px_-12px_var(--primary)]'
								render={<Link href={labels.primaryCTA.href} />}
							>
								{labels.primaryCTA.label}
								<ArrowRightIcon className='ms-2 size-4 rtl-flip' aria-hidden />
							</Button>
							<Button
								variant='outline'
								className='min-h-13 rounded-lg bg-background/60 px-5 text-sm'
								render={<Link href={labels.secondaryCTA.href} />}
							>
								{labels.secondaryCTA.label}
							</Button>
						</div>
						<p className='mt-4 text-xs leading-5 text-muted-foreground'>
							{hero.bookingHint}
						</p>
						<ul className='mt-8 grid grid-cols-3 gap-3 border-t border-border/70 pt-6 lg:mt-10'>
							{hero.benefits.map((benefit, index) => {
								const Icon = benefitIcons[index];
								return (
									<li
										key={benefit}
										className='flex flex-col items-start gap-2 sm:flex-row sm:gap-3'
									>
										<Icon
											aria-hidden
											className='size-5 shrink-0 text-brand-readable'
										/>
										<span className='max-w-40 text-xs leading-5 text-muted-foreground'>
											{benefit}
										</span>
									</li>
								);
							})}
						</ul>
					</div>
					<div
						id='hero-audit'
						className='relative min-w-0 scroll-mt-24'
						data-analytics-section='platform_audit'
					>
						<div
							aria-hidden
							className='pointer-events-none absolute -inset-3 -z-10 rounded-[1.75rem] border border-primary/15 bg-primary/5 sm:-inset-4'
						/>
						<AuditForm compact />
					</div>
				</div>
				<div className='grid gap-5 border-t border-border/70 py-7 lg:grid-cols-[0.7fr_1fr_1fr] lg:items-center lg:gap-8'>
					<div>
						<p className='text-[10px] font-semibold tracking-[0.16em] text-brand-readable uppercase'>
							{hero.proofEyebrow}
						</p>
						<h2 className='mt-2 text-lg font-medium tracking-tight'>
							{hero.proofTitle}
						</h2>
					</div>
					{studies.map((study) => (
						<Link
							key={study.slug}
							href={study.href}
							className='group flex min-w-0 items-center gap-4 rounded-xl border border-border/70 bg-card/60 p-3 outline-none transition-colors hover:border-primary/50 hover:bg-card focus-visible:ring-3 focus-visible:ring-ring/50'
						>
							<div className='relative h-16 w-24 shrink-0 overflow-hidden rounded-md border border-border sm:h-20 sm:w-28'>
								<Image
									src={study.image.src}
									alt=''
									fill
									sizes='112px'
									className='object-cover object-top transition-transform duration-300 motion-safe:group-hover:scale-105'
								/>
							</div>
							<div className='min-w-0 flex-1'>
								<p className='text-[10px] leading-4 text-muted-foreground'>
									{study.industry}
								</p>
								<p className='mt-1 text-xs leading-5 font-semibold'>
									{study.title}
								</p>
							</div>
							<ArrowRightIcon
								aria-hidden
								className='size-4 shrink-0 text-brand-readable rtl-flip'
							/>
						</Link>
					))}
				</div>
			</Container>
		</header>
	);
}
