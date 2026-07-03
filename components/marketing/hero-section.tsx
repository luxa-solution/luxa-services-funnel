import { CTAButtonGroup } from '@/components/marketing/cta-button-group';
import { Container } from '@/components/marketing/container';
import { DashboardMockupFrame } from '@/components/marketing/dashboard-mockup-frame';
import { Eyebrow } from '@/components/marketing/section-heading';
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
				className='pointer-events-none absolute inset-0 bg-grid-lines'
			/>
			<Container className='relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] lg:gap-16 lg:py-28'>
				<div className='flex flex-col gap-6'>
					{eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
					<h1 className='text-4xl font-semibold tracking-tight text-balance md:text-5xl md:leading-[1.08] xl:text-6xl'>
						{title}
					</h1>
					<p className='max-w-xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8'>
						{description}
					</p>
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
				<div className='relative'>
					<div
						aria-hidden
						className='absolute -inset-8 rounded-[2rem] bg-primary/5 blur-2xl'
					/>
					<DashboardMockupFrame className='relative' />
				</div>
			</Container>
		</header>
	);
}
