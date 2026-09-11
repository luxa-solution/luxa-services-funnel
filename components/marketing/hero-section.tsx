import type { ReactNode } from 'react';
import { Container } from '@/components/marketing/container';
import { EditorialBackdrop } from '@/components/marketing/editorial-backdrop';
import { Eyebrow } from '@/components/marketing/section-heading';
import { BookingButton } from '@/components/audit/booking';
import { funnelCopy } from '@/data/funnel';
import type { Locale } from '@/lib/locale';

type HeroSectionProps = {
	eyebrow?: string;
	title: ReactNode;
	description: string;
	locale: Locale;
};
export function HeroSection({
	eyebrow,
	title,
	description,
	locale,
}: HeroSectionProps) {
	const auditCopy = funnelCopy[locale].heroAudit;
	return (
		<header
			data-analytics-section='hero'
			className='relative isolate overflow-hidden border-b border-border/60 bg-hero-glow'
		>
			<EditorialBackdrop />
			<div
				aria-hidden
				className='pointer-events-none absolute inset-y-0 end-0 hidden w-[20%] border-s border-border/50 bg-card/25 lg:block'
			/>

			<Container className='relative grid items-center gap-16 py-18 md:py-24 lg:min-h-[calc(100svh-4rem)] lg:max-w-7xl lg:grid-cols-1 lg:gap-24 lg:py-20 xl:gap-28'>
				<div className='relative z-10 max-w-3xl'>
					{eyebrow ? (
						<div className='animate-rise'>
							<Eyebrow>{eyebrow}</Eyebrow>
						</div>
					) : null}
					<h1 className='animate-rise animate-rise-delay-1 mt-7 text-[clamp(3rem,5.5vw,5.65rem)] leading-[0.96] font-semibold tracking-[-0.05em] text-balance'>
						{title}
					</h1>
					<p className='animate-rise animate-rise-delay-2 mt-8 max-w-xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8'>
						{description}
					</p>

					<BookingButton className='mt-8 h-13 px-7' />

					<div className='animate-rise animate-rise-delay-3 mt-9 grid max-w-xl gap-px border-y border-border/70 bg-border/70 sm:grid-cols-3'>
						{auditCopy.points.map((point, index) => (
							<div
								key={point}
								className='bg-background/85 px-4 py-4 backdrop-blur-sm'
							>
								<p className='font-mono text-[10px] text-primary'>
									0{index + 1}
								</p>
								<p className='mt-2 text-xs leading-5 text-secondary-foreground'>
									{point}
								</p>
							</div>
						))}
					</div>
				</div>
			</Container>
		</header>
	);
}
