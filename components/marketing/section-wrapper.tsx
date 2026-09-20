import type { ReactNode } from 'react';

import { EditorialBackdrop } from '@/components/marketing/editorial-backdrop';
import type { LandingSection } from '@/lib/analytics/events';
import { cn } from '@/lib/utils';

type SectionWrapperProps = {
	children: ReactNode;
	className?: string;
	/** Visual treatment for section rhythm */
	variant?: 'default' | 'tinted' | 'glow' | 'glow-accent' | 'glow-teal';
	/** Vertical spacing scale */
	spacing?: 'default' | 'compact';
	reveal?: boolean;
	/** Use the shared marketing hero backdrop behind this section. */
	patterned?: boolean;
	id?: string;
	analyticsSection?: LandingSection;
	'aria-labelledby'?: string;
};

export function SectionWrapper({
	children,
	className,
	variant = 'default',
	spacing = 'default',
	reveal = true,
	patterned = false,
	id,
	analyticsSection,
	'aria-labelledby': ariaLabelledby,
}: SectionWrapperProps) {
	return (
		<section
			id={id}
			data-analytics-section={analyticsSection}
			aria-labelledby={ariaLabelledby}
			className={cn(
				patterned && 'relative isolate overflow-hidden bg-hero-glow',
				id && 'scroll-mt-24',
				variant === 'tinted' && 'border-y border-border/60 bg-card/40',
				variant === 'glow' && 'bg-section-glow',
				variant === 'glow-accent' && 'bg-section-glow-accent',
				variant === 'glow-teal' && 'bg-section-glow-teal',
			)}
		>
			{patterned && <EditorialBackdrop />}
			<div
				className={cn(
					'mx-auto w-full max-w-7xl px-6',
					patterned && 'relative',
					reveal && 'section-reveal',
					spacing === 'default' ? 'py-16 md:py-24' : 'py-12 md:py-16',
					className,
				)}
			>
				{children}
			</div>
		</section>
	);
}
