import type { ReactNode } from 'react';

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
				variant === 'tinted' && 'border-y border-border/60 bg-card/40',
				variant === 'glow' && 'bg-section-glow',
				variant === 'glow-accent' && 'bg-section-glow-accent',
				variant === 'glow-teal' && 'bg-section-glow-teal',
			)}
		>
			<div
				className={cn(
					'mx-auto w-full max-w-7xl px-6',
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
