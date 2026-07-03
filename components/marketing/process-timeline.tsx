import type { ProcessStep } from '@/types/marketing';

type ProcessTimelineProps = {
	steps: ProcessStep[];
};

export function ProcessTimeline({ steps }: ProcessTimelineProps) {
	return (
		<ol className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
			{steps.map((step, index) => (
				<li
					key={step.title}
					className='group relative flex flex-col rounded-2xl border border-border/80 bg-card p-6 transition-colors hover:border-primary/30'>
					<div className='flex items-center gap-3'>
						<span
							aria-hidden
							className='inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 font-mono text-sm font-semibold text-primary'>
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
						<span className='font-semibold tracking-wide text-secondary-foreground uppercase'>
							Deliverable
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
