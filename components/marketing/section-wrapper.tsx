import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

type SectionWrapperProps = {
	children: ReactNode;
	className?: string;
	/** Visual treatment for section rhythm */
	variant?: 'default' | 'tinted' | 'glow' | 'glow-accent' | 'glow-teal';
	/** Vertical spacing scale */
	spacing?: 'default' | 'compact';
	id?: string;
	'aria-labelledby'?: string;
};

export function SectionWrapper({
	children,
	className,
	variant = 'default',
	spacing = 'default',
	id,
	'aria-labelledby': ariaLabelledby,
}: SectionWrapperProps) {
	return (
		<section
			id={id}
			aria-labelledby={ariaLabelledby}
			className={cn(
				variant === 'tinted' && 'border-y border-border/60 bg-card/40',
				variant === 'glow' && 'bg-section-glow',
				variant === 'glow-accent' && 'bg-section-glow-accent',
				variant === 'glow-teal' && 'bg-section-glow-teal',
			)}>
			<div
				className={cn(
					'section-reveal mx-auto w-full max-w-7xl px-6',
					spacing === 'default' ? 'py-16 md:py-24' : 'py-12 md:py-16',
					className,
				)}>
				{children}
			</div>
		</section>
	);
}
