import { CTAButtonGroup } from '@/components/marketing/cta-button-group';
import { Container } from '@/components/marketing/container';
import { Eyebrow } from '@/components/marketing/section-heading';
import type { CTA } from '@/types/marketing';

type PageHeaderProps = {
	eyebrow?: string;
	title: string;
	description: string;
	primaryCTA?: CTA;
	secondaryCTA?: CTA;
};

export function PageHeader({
	eyebrow,
	title,
	description,
	primaryCTA,
	secondaryCTA,
}: PageHeaderProps) {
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
			<Container className='relative flex flex-col gap-6 py-16 md:py-24'>
				{eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
				<h1 className='max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-5xl md:leading-[1.1]'>
					{title}
				</h1>
				<p className='max-w-2xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8'>
					{description}
				</p>
				{primaryCTA || secondaryCTA ? (
					<CTAButtonGroup
						primaryCTA={primaryCTA}
						secondaryCTA={secondaryCTA}
					/>
				) : null}
			</Container>
		</header>
	);
}
