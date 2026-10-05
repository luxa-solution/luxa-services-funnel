import { HeadingAccent } from '@/components/marketing/heading-accent';
import { CTAButtonGroup } from '@/components/marketing/cta-button-group';
import { Container } from '@/components/marketing/container';
import { EditorialBackdrop } from '@/components/marketing/editorial-backdrop';
import { Eyebrow } from '@/components/marketing/section-heading';
import type { CTA } from '@/types/marketing';

type PageHeaderProps = {
	eyebrow?: string;
	title: string;
	description: string;
	note?: string;
	primaryCTA?: CTA;
	secondaryCTA?: CTA;
};

export function PageHeader({
	eyebrow,
	title,
	description,
	note,
	primaryCTA,
	secondaryCTA,
}: PageHeaderProps) {
	return (
		<header className='relative isolate overflow-hidden bg-hero-glow'>
			<EditorialBackdrop />
			<Container className='relative grid gap-10 py-16 md:py-24 lg:max-w-7xl lg:grid-cols-[minmax(0,7fr)_minmax(20rem,4fr)] lg:items-end lg:gap-24 lg:py-24'>
				<div className='max-w-4xl'>
					{eyebrow ? (
						<div className='animate-rise'>
							<Eyebrow>{eyebrow}</Eyebrow>
						</div>
					) : null}
					<h1 className='vh-page-title animate-rise animate-rise-delay-1 mt-6'>
						<HeadingAccent>{title}</HeadingAccent>
					</h1>
				</div>

				<div className='animate-rise animate-rise-delay-2 min-w-0'>
					<p className='max-w-xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8'>
						{description}
					</p>
					{note ? (
						<p className='mt-4 font-mono text-[11px] tracking-[0.08em] text-secondary-foreground uppercase'>
							{note}
						</p>
					) : null}
					{primaryCTA || secondaryCTA ? (
						<CTAButtonGroup
							className='mt-8'
							primaryCTA={primaryCTA}
							secondaryCTA={secondaryCTA}
						/>
					) : null}
				</div>
			</Container>
		</header>
	);
}
