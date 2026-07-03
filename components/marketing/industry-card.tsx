import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';

import type { Industry } from '@/types/marketing';

type IndustryCardProps = {
	industry: Industry;
};

export function IndustryCard({ industry }: IndustryCardProps) {
	return (
		<article className='group relative flex flex-col rounded-2xl border border-border/80 bg-card p-6 transition-colors hover:border-primary/40'>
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
							className='size-1 rounded-full bg-primary/70'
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
