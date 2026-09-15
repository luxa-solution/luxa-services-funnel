import type { ComponentPropsWithoutRef, ElementType } from 'react';

import { cn } from '@/lib/utils';

type SurfaceProps = ComponentPropsWithoutRef<'div'> & {
	/** Render as a different semantic element, e.g. 'article' or 'aside'. */
	as?: ElementType;
};

/**
 * Soft premium panel, gradient depth, inner edge highlight.
 * For large content panels, page-level emphasis, and structured groups.
 */
export function PremiumSurface({
	children,
	className,
	as: Tag = 'div',
	...rest
}: SurfaceProps) {
	return (
		<Tag
			className={cn('surface-premium rounded-none', className)}
			{...rest}>
			{children}
		</Tag>
	);
}

/**
 * Glass surface, translucent blur with solid fallback.
 * For featured cards, nav-level overlays, and emphasis panels. Use selectively.
 */
export function GlassCard({
	children,
	className,
	as: Tag = 'div',
	...rest
}: SurfaceProps) {
	return (
		<Tag
			className={cn('surface-glass rounded-none', className)}
			{...rest}>
			{children}
		</Tag>
	);
}

/**
 * Liquid-glass floating panel, highest-impact material.
 * Reserved for hero overlays and the final CTA. Do not use broadly.
 */
export function FloatingGlassPanel({
	children,
	className,
	as: Tag = 'div',
	...rest
}: SurfaceProps) {
	return (
		<Tag
			className={cn('surface-liquid-glass rounded-none', className)}
			{...rest}>
			{children}
		</Tag>
	);
}
