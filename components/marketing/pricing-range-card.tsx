import { CheckIcon } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { PricingRange } from '@/types/marketing';

type PricingRangeCardProps = {
	pricingRange: PricingRange;
	highlighted?: boolean;
};

export function PricingRangeCard({
	pricingRange,
	highlighted = false,
}: PricingRangeCardProps) {
	return (
		<article
			className={cn(
				'card-lift flex flex-col rounded-2xl p-6 md:p-7',
				highlighted
					? 'surface-liquid-glass border-primary/35 shadow-[0_0_48px_-16px_rgba(56,189,248,0.4)] hover:border-primary/50'
					: 'surface-elevated hover:border-primary/30',
			)}>
			<div className='flex items-baseline justify-between gap-3'>
				<h3 className='text-base font-semibold tracking-tight'>
					{pricingRange.name}
				</h3>
				{highlighted ? (
					<span className='rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary'>
						Most common
					</span>
				) : null}
			</div>
			<p className='mt-3 text-2xl font-semibold tracking-tight text-foreground'>
				{pricingRange.range}
				<span className='ml-2 text-xs font-medium text-muted-foreground'>
					guidance
				</span>
			</p>
			<p className='mt-3 text-sm leading-6 text-muted-foreground'>
				{pricingRange.description}
			</p>
			<div className='mt-5 space-y-4 border-t border-border/60 pt-5'>
				<div>
					<p className='text-xs font-semibold tracking-wide text-secondary-foreground uppercase'>
						Best for
					</p>
					<ul className='mt-2 flex flex-wrap gap-2'>
						{pricingRange.bestFor.map((item) => (
							<li
								key={item}
								className='rounded-full border border-border/80 bg-background/60 px-2.5 py-1 text-xs text-secondary-foreground'>
								{item}
							</li>
						))}
					</ul>
				</div>
				<div>
					<p className='text-xs font-semibold tracking-wide text-secondary-foreground uppercase'>
						Typically includes
					</p>
					<ul className='mt-2 space-y-1.5 text-sm text-muted-foreground'>
						{pricingRange.includes.map((item) => (
							<li
								key={item}
								className='flex items-start gap-2'>
								<CheckIcon
									className='mt-0.5 size-4 shrink-0 text-accent-teal'
									aria-hidden
								/>
								{item}
							</li>
						))}
					</ul>
				</div>
			</div>
		</article>
	);
}
