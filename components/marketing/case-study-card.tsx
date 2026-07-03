import Link from 'next/link';
import { ArrowRightIcon, CheckIcon } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import type { CaseStudy } from '@/types/marketing';

type CaseStudyCardProps = {
	caseStudy: CaseStudy;
};

export function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
	return (
		<article className='group relative flex flex-col rounded-2xl border border-border/80 bg-card p-6 transition-colors hover:border-primary/40'>
			<div className='flex flex-wrap gap-2'>
				<Badge className='bg-primary/10 text-primary'>
					{caseStudy.projectType}
				</Badge>
				<Badge variant='outline'>{caseStudy.industry}</Badge>
			</div>
			<h3 className='mt-4 text-lg font-semibold tracking-tight'>
				<Link
					href={caseStudy.href}
					className='outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50'>
					{caseStudy.title}
				</Link>
			</h3>
			<p className='mt-2 flex-1 text-sm leading-6 text-muted-foreground'>
				{caseStudy.summary}
			</p>
			<ul className='mt-4 space-y-2 text-sm text-secondary-foreground'>
				{caseStudy.outcomes.map((outcome) => (
					<li
						key={outcome}
						className='flex items-start gap-2'>
						<CheckIcon
							className='mt-0.5 size-4 shrink-0 text-chart-2'
							aria-hidden
						/>
						{outcome}
					</li>
				))}
			</ul>
			<p className='mt-5 flex items-center gap-1.5 border-t border-border/60 pt-4 text-sm font-medium text-primary'>
				Read the case study
				<ArrowRightIcon
					className='size-4 transition-transform group-hover:translate-x-0.5'
					aria-hidden
				/>
			</p>
		</article>
	);
}
