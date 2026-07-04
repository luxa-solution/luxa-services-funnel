import { CheckIcon } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { PricingRange } from '@/types/marketing';

type PricingRangeCardProps = {
	pricingRange: PricingRange;
	highlighted?: boolean;
};

/**
 * Investment guidance card — deliberately different from feature/solution
 * cards: large numeric range, quiet scope labels, consultative footer.
 */
export function PricingRangeCard({
	pricingRange,
	highlighted = false,
}: PricingRangeCardProps) {
	return (
		<article
			className={cn(
				'card-lift flex flex-col rounded-2xl p-6 md:p-8',
				highlighted
					? 'surface-liquid-glass border-primary/35 shadow-[0_0_48px_-16px_rgba(56,189,248,0.4)] hover:border-primary/50'
					: 'surface-elevated hover:border-primary/30',
			)}>
			<div className='flex items-center justify-between gap-3'>
				<p className='text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase'>
					{pricingRange.name}
				</p>
				{highlighted ? (
					<span className='rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary'>
						Most engagements
					</span>
				) : null}
			</div>

			<p className='mt-4 flex items-baseline gap-2'>
				<span className='font-mono text-3xl font-semibold tracking-tight text-foreground md:text-4xl'>
					{pricingRange.range}
				</span>
				<span className='text-xs font-medium text-muted-foreground'>
					guidance
				</span>
			</p>

			<p className='mt-3 text-sm leading-6 text-muted-foreground'>
				{pricingRange.description}
			</p>

			<p className='mt-5 border-t border-border/60 pt-4 text-sm leading-6'>
				<span className='font-semibold text-secondary-foreground'>
					Best for:{' '}
				</span>
				<span className='text-muted-foreground'>
					{pricingRange.bestFor.join(' · ')}
				</span>
			</p>

			<ul className='mt-4 flex-1 space-y-2 text-sm text-muted-foreground'>
				{pricingRange.includes.map((item) => (
					<li
						key={item}
						className='flex items-start gap-2.5'>
						<CheckIcon
							className='mt-0.5 size-4 shrink-0 text-accent-teal'
							aria-hidden
						/>
						{item}
					</li>
				))}
			</ul>

			<p className='mt-6 border-t border-border/60 pt-4 text-xs leading-5 text-muted-foreground'>
				Confirmed after the audit — scoped to your workflows, roles, and
				integrations.
			</p>
		</article>
	);
}
