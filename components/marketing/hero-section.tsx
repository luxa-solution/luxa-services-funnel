import {
	CheckCircle2Icon,
	ShieldCheckIcon,
	TrendingUpIcon,
} from 'lucide-react';

import { CTAButtonGroup } from '@/components/marketing/cta-button-group';
import { Container } from '@/components/marketing/container';
import { DashboardMockupFrame } from '@/components/marketing/dashboard-mockup-frame';
import { Eyebrow } from '@/components/marketing/section-heading';
import { FloatingGlassPanel, GlassCard } from '@/components/marketing/surfaces';
import type { CTA } from '@/types/marketing';

type HeroSectionProps = {
	eyebrow?: string;
	title: string;
	description: string;
	primaryCTA?: CTA;
	secondaryCTA?: CTA;
};

export function HeroSection({
	eyebrow,
	title,
	description,
	primaryCTA,
	secondaryCTA,
}: HeroSectionProps) {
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
			<Container className='relative grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] lg:gap-16 lg:py-28'>
				<div className='flex flex-col gap-6'>
					{eyebrow ? (
						<div className='animate-rise'>
							<Eyebrow>{eyebrow}</Eyebrow>
						</div>
					) : null}
					<h1 className='animate-rise animate-rise-delay-1 text-4xl font-semibold tracking-tight text-balance md:text-5xl md:leading-[1.08] xl:text-6xl'>
						{title}
					</h1>
					<p className='animate-rise animate-rise-delay-2 max-w-xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8'>
						{description}
					</p>
					<div className='animate-rise animate-rise-delay-3 flex flex-col gap-4'>
						<CTAButtonGroup
							primaryCTA={primaryCTA}
							secondaryCTA={secondaryCTA}
							className='mt-2'
						/>
						<p className='text-xs text-muted-foreground'>
							Diagnosis before development. Every engagement starts with a
							Platform Audit.
						</p>
					</div>
				</div>

				{/* Layered product visual */}
				<div className='animate-rise animate-rise-delay-2 relative'>
					<div
						aria-hidden
						className='absolute -inset-10 rounded-[2.5rem] bg-[radial-gradient(60%_60%_at_60%_30%,rgba(56,189,248,0.12),transparent_70%),radial-gradient(50%_50%_at_20%_80%,rgba(99,102,241,0.1),transparent_70%)] blur-2xl'
					/>
					<DashboardMockupFrame className='relative' />

					{/* Floating glass accents */}
					<FloatingGlassPanel
						aria-hidden
						className='absolute -top-5 -right-3 hidden items-center gap-2.5 rounded-xl px-3.5 py-2.5 md:flex'>
						<span className='flex size-7 items-center justify-center rounded-lg bg-accent-teal/15 text-accent-teal'>
							<CheckCircle2Icon className='size-3.5' />
						</span>
						<div className='text-[11px] leading-tight'>
							<p className='font-semibold text-foreground'>Approval logged</p>
							<p className='text-muted-foreground'>Audit trail updated</p>
						</div>
					</FloatingGlassPanel>
					<FloatingGlassPanel
						aria-hidden
						className='absolute -bottom-6 -left-4 hidden items-center gap-2.5 rounded-xl px-3.5 py-2.5 md:flex'>
						<span className='flex size-7 items-center justify-center rounded-lg bg-primary/15 text-primary'>
							<TrendingUpIcon className='size-3.5' />
						</span>
						<div className='text-[11px] leading-tight'>
							<p className='font-semibold text-foreground'>
								Revenue visibility
							</p>
							<p className='text-muted-foreground'>Reporting up to date</p>
						</div>
					</FloatingGlassPanel>
					<GlassCard
						aria-hidden
						className='absolute top-1/2 -right-6 hidden -translate-y-1/2 items-center gap-2 rounded-full px-3 py-1.5 xl:flex'>
						<ShieldCheckIcon className='size-3.5 text-accent-violet' />
						<span className='text-[10px] font-semibold tracking-wide text-secondary-foreground'>
							Role-based access
						</span>
					</GlassCard>
				</div>
			</Container>
		</header>
	);
}
