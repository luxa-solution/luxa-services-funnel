import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { Industry } from '@/types/marketing';

/** Per-vertical accent — assigned, not decorative. */
const industryAccents: Record<string, { hairline: string; dot: string }> = {
	education: { hairline: 'via-primary/50', dot: 'bg-primary/70' },
	'healthcare-training': {
		hairline: 'via-accent-teal/50',
		dot: 'bg-accent-teal/70',
	},
	'business-operations': {
		hairline: 'via-accent-violet/50',
		dot: 'bg-accent-violet/70',
	},
	'saas-founders': { hairline: 'via-primary/50', dot: 'bg-primary/70' },
};

type IndustryCardProps = {
	industry: Industry;
};

export function IndustryCard({ industry }: IndustryCardProps) {
	const accent = industryAccents[industry.slug] ?? industryAccents.education;

	return (
		<article className='group surface-elevated card-lift relative flex flex-col overflow-hidden rounded-2xl p-6 hover:border-primary/40'>
			<span
				aria-hidden
				className={cn(
					'absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent to-transparent',
					accent.hairline,
				)}
			/>
			<h3 className='text-base font-semibold tracking-tight'>
				<Link
					href={industry.href}
					className='outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50'>
					{industry.title}
				</Link>
			</h3>
			<p className='mt-2 flex-1 text-sm leading-6 text-muted-foreground'>
				{industry.summary}
			</p>
			<ul className='mt-4 space-y-1.5 text-xs text-secondary-foreground'>
				{industry.commonNeeds.map((need) => (
					<li
						key={need}
						className='flex items-center gap-2'>
						<span
							aria-hidden
							className={cn('size-1 rounded-full', accent.dot)}
						/>
						{need}
					</li>
				))}
			</ul>
			<p className='mt-5 flex items-center gap-1.5 border-t border-border/60 pt-4 text-sm font-medium text-primary'>
				See how it applies
				<ArrowRightIcon
					className='size-4 transition-transform group-hover:translate-x-0.5'
					aria-hidden
				/>
			</p>
		</article>
	);
}
