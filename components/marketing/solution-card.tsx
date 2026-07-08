import Link from 'next/link';
import {
	ArrowRightIcon,
	GaugeIcon,
	GraduationCapIcon,
	PanelsTopLeftIcon,
	type LucideIcon,
	WorkflowIcon,
} from 'lucide-react';

import type { Locale } from '@/lib/locale';
import type { Solution } from '@/types/marketing';

const solutionIcons: Record<string, LucideIcon> = {
	'custom-lms': GraduationCapIcon,
	'business-dashboards': GaugeIcon,
	'internal-tools': WorkflowIcon,
	'saas-portals': PanelsTopLeftIcon,
};

type SolutionCardProps = {
	solution: Solution;
	locale?: Locale;
};

export function SolutionCard({ solution, locale = 'en' }: SolutionCardProps) {
	const Icon = solutionIcons[solution.slug] ?? PanelsTopLeftIcon;
	const exploreLabel = locale === 'ar' ? 'استكشف' : 'Explore';

	return (
		<article className='group surface-elevated card-lift relative flex flex-col rounded-2xl p-6 hover:border-primary/40 md:p-7'>
			<div className='flex items-center gap-3'>
				<span
					aria-hidden
					className='flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-linear-to-br from-primary/15 to-accent-violet/10 text-primary transition-colors group-hover:border-primary/40'>
					<Icon className='size-4.5' />
				</span>
				<h3 className='text-lg font-semibold tracking-tight'>
					<Link
						href={solution.href}
						className='outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50'>
						{solution.title}
					</Link>
				</h3>
			</div>
			<p className='mt-3 text-sm leading-6 text-muted-foreground'>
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
				{exploreLabel} {solution.shortTitle}
				<ArrowRightIcon
					className='rtl-flip size-4 transition-transform group-hover:translate-x-0.5'
					aria-hidden
				/>
			</p>
		</article>
	);
}
