import Link from 'next/link';
import {
	ArrowRightIcon,
	ScanLineIcon,
	LayersIcon,
	RouteIcon,
} from 'lucide-react';
import { Container } from '@/components/marketing/container';
import { AuditForm } from '@/components/audit/audit-form';
import { enquiryCopy } from '@/data/audit';
import { homepageCopy } from '@/data/homepage';
import type { Locale } from '@/lib/locale';

export function HeroSection({ locale }: { locale: Locale }) {
	const copy = homepageCopy[locale];
	const audit = enquiryCopy[locale];
	const outcomeIcons = [ScanLineIcon, LayersIcon, RouteIcon];
	return (
		<header
			data-analytics-section='hero'
			className='relative isolate border-b border-border/60 bg-background'
		>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_15%,color-mix(in_oklch,var(--primary)_9%,transparent),transparent_60%)]'
			/>
			<Container className='grid gap-9 py-9 sm:gap-12 sm:py-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:py-20 xl:gap-24'>
				<div className='min-w-0'>
					<p className='text-[11px] font-semibold tracking-[0.16em] text-brand-readable uppercase'>
						{copy.eyebrow}
					</p>
					<h1 className='mt-5 max-w-2xl text-[clamp(2.4rem,4.7vw,4.5rem)] leading-[1.04] font-semibold tracking-[-0.055em] text-balance'>
						{copy.title}
						<br />
						<span className='text-brand-readable'>{copy.accent}</span>
					</h1>
					<p className='mt-6 max-w-lg text-base leading-7 text-muted-foreground lg:text-lg lg:leading-8'>
						{copy.description}
					</p>
					<Link
						href='/case-studies'
						className='mt-6 inline-flex min-h-11 items-center gap-3 rounded-md text-sm font-semibold underline decoration-border underline-offset-8 outline-none transition-colors hover:text-brand-readable focus-visible:ring-3 focus-visible:ring-ring/50'
					>
						{audit.proofLink}
						<ArrowRightIcon className='size-4 rtl-flip' aria-hidden />
					</Link>
					<ol className='mt-9 hidden grid-cols-3 gap-5 lg:grid'>
						{copy.heroOutcomes.map((outcome, index) => {
							const Icon = outcomeIcons[index];
							return (
								<li key={outcome.label} className='relative min-w-0'>
									<div className='mb-4 flex items-center gap-3'>
										<span className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-brand-readable'>
											<Icon className='size-5' aria-hidden />
										</span>
										{index < 2 && (
											<span className='h-px flex-1 bg-border' aria-hidden />
										)}
									</div>
									<p className='text-[10px] font-semibold tracking-widest text-brand-readable uppercase'>
										{outcome.label}
									</p>
									<h2 className='mt-2 text-sm leading-5 font-semibold'>
										{outcome.title}
									</h2>
									<p className='mt-2 text-xs leading-5 text-muted-foreground'>
										{outcome.description}
									</p>
								</li>
							);
						})}
					</ol>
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
