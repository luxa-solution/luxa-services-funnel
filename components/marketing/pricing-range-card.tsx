import { CheckIcon, SparklesIcon } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { PricingRange } from '@/types/marketing';

type PricingRangeCardProps = {
	pricingRange: PricingRange;
	highlighted?: boolean;
};

/**
 * Redesigned Investment range card - presents premium investment guidance
 * rather than a basic list. Figure-forward, beautifully typographed, with clear ranges
 * and consultative footers.
 */
export function PricingRangeCard({
	pricingRange,
	highlighted = false,
}: PricingRangeCardProps) {
	// Derive premium figure and range note based on range data
	let figureText = pricingRange.range;
	let rangeNote = 'Confirmed via audit';

	if (pricingRange.name === 'Audit & Scope') {
		figureText = 'Bespoke';
		rangeNote = 'Operations-led audit';
	} else if (pricingRange.name === 'Starter Build') {
		figureText = 'From $8k';
		rangeNote = 'Typical builds: $8k to $15k';
	} else if (pricingRange.name === 'Focused Platform') {
		figureText = 'From $15k';
		rangeNote = 'Typical builds: $15k to $35k';
	} else if (pricingRange.name === 'Expanded Platform') {
		figureText = 'From $35k';
		rangeNote = 'Typical builds: $35k++';
	}

	return (
		<article
			className={cn(
				'card-lift flex flex-col rounded-2xl p-6 md:p-8 transition-all',
				highlighted
					? 'surface-liquid-glass border-primary/45 shadow-[0_0_48px_-16px_rgba(56,189,248,0.35)] hover:border-primary/60 hover:-translate-y-1.5'
					: 'surface-premium border-border/80 hover:border-primary/40 hover:-translate-y-1',
			)}>
			<div className='flex items-center justify-between gap-3'>
				<p className='text-xs font-semibold tracking-[0.16em] text-muted-foreground/90 uppercase'>
					{pricingRange.name}
				</p>
				{highlighted ? (
					<span className='inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-primary uppercase'>
						<SparklesIcon className='size-2.5' />
						Recommended
					</span>
				) : null}
			</div>

			{/* Beautiful figure typography */}
			<div className='mt-5 flex flex-col gap-1.5'>
				<span className='font-mono text-3xl font-bold tracking-tight text-foreground md:text-4xl bg-linear-to-r from-foreground via-foreground/90 to-muted-foreground bg-clip-text text-transparent'>
					{figureText}
				</span>
				<span className='text-xs font-semibold tracking-wide text-primary uppercase'>
					{rangeNote}
				</span>
			</div>

			<p className='mt-4 text-sm leading-relaxed text-muted-foreground/90'>
				{pricingRange.description}
			</p>

			<div className='mt-5 border-t border-border/40 pt-4 text-xs leading-relaxed'>
				<p className='font-semibold text-secondary-foreground uppercase tracking-wider text-[11px] mb-1'>
					Best for:
				</p>
				<p className='text-muted-foreground text-sm font-medium'>
					{pricingRange.bestFor.join(', ')}
				</p>
			</div>

			<div className='mt-5 flex-1 space-y-3.5 border-t border-border/40 pt-4'>
				<p className='text-[10px] font-bold tracking-widest text-muted-foreground uppercase'>
					Core Deliverables:
				</p>
				<ul className='space-y-2.5 text-sm text-muted-foreground'>
					{pricingRange.includes.map((item) => (
						<li
							key={item}
							className='flex items-start gap-2.5'>
							<CheckIcon
								className='mt-0.5 size-4 shrink-0 text-accent-teal'
								aria-hidden
							/>
							<span className='text-sm leading-tight font-medium'>{item}</span>
						</li>
					))}
				</ul>
			</div>

			{/* Consultative Footer */}
			<div className='mt-8 border-t border-border/40 pt-4'>
				<p className='text-[11px] font-medium leading-relaxed text-muted-foreground/80 italic'>
					Scope finalized during the audit process, custom-modeled on your
					precise workflows, roles, and integrations.
				</p>
			</div>
		</article>
	);
}
