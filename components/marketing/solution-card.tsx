import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';

import type { Solution } from '@/types/marketing';

type SolutionCardProps = {
	solution: Solution;
};

export function SolutionCard({ solution }: SolutionCardProps) {
	return (
		<article className='group relative flex flex-col rounded-2xl border border-border/80 bg-card p-6 transition-colors hover:border-primary/40 md:p-7'>
			<h3 className='text-lg font-semibold tracking-tight'>
				<Link
					href={solution.href}
					className='outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50'>
					{solution.title}
				</Link>
			</h3>
			<p className='mt-2 text-sm leading-6 text-muted-foreground'>
				{solution.summary}
			</p>
			<ul className='mt-4 flex flex-wrap gap-2'>
				{solution.idealFor.map((item) => (
					<li
						key={item}
						className='rounded-full border border-border/80 bg-background/60 px-2.5 py-1 text-xs font-medium text-secondary-foreground'>
						{item}
					</li>
				))}
			</ul>
			<p className='mt-5 flex items-center gap-1.5 border-t border-border/60 pt-4 text-sm font-medium text-primary'>
				Explore {solution.shortTitle}
				<ArrowRightIcon
					className='size-4 transition-transform group-hover:translate-x-0.5'
					aria-hidden
				/>
			</p>
		</article>
	);
}
