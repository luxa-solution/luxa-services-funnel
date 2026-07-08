import { marketingCopy } from '@/data/localized';
import type { Locale } from '@/lib/locale';
import type { ProcessStep } from '@/types/marketing';

type ProcessTimelineProps = {
	steps: ProcessStep[];
	locale?: Locale;
};

export function ProcessTimeline({ steps, locale = 'en' }: ProcessTimelineProps) {
	const copy = marketingCopy[locale].labels;

	return (
		<ol className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
			{steps.map((step, index) => (
				<li
					key={step.title}
					className='group surface-elevated card-lift relative flex flex-col rounded-2xl p-6 hover:border-primary/35'>
					<div className='flex items-center gap-3'>
						<span
							aria-hidden
							className='inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-linear-to-br from-primary/15 to-accent-violet/10 font-mono text-sm font-semibold text-primary'>
							{String(index + 1).padStart(2, '0')}
						</span>
						<h3 className='text-base font-semibold tracking-tight'>
							{step.title}
						</h3>
					</div>
					<p className='mt-3 flex-1 text-sm leading-6 text-muted-foreground'>
						{step.description}
					</p>
					<p className='mt-4 border-t border-border/60 pt-3 text-xs leading-5'>
						<span className='font-semibold tracking-wide text-accent-teal uppercase'>
							{copy.deliverable}
						</span>
						<span className='mt-1 block text-muted-foreground'>
							{step.deliverable}
						</span>
					</p>
				</li>
			))}
		</ol>
	);
}
