import { ArrowRightIcon } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { WorkflowStep } from '@/types/marketing';

type WorkflowPreviewProps = {
	title: string;
	steps: WorkflowStep[];
	className?: string;
};

export function WorkflowPreview({
	title,
	steps,
	className,
}: WorkflowPreviewProps) {
	return (
		<div className={cn('surface-premium rounded-none p-6 md:p-8', className)}>
			<h3 className='text-sm font-semibold tracking-[0.14em] text-muted-foreground uppercase'>
				{title}
			</h3>
			<ol className='mt-6 grid gap-6 md:grid-cols-4 md:gap-4'>
				{steps.map((step, index) => (
					<li
						key={step.label}
						className='relative flex gap-4 md:flex-col md:gap-3'>
						<div className='flex items-center gap-2 md:w-full'>
							<span
								aria-hidden
								className={cn(
									'inline-flex size-7 shrink-0 items-center justify-center rounded-none border font-mono text-xs font-semibold',
									index === steps.length - 1
										? 'border-accent-teal/35 bg-accent-teal/10 text-accent-teal'
										: 'border-primary/30 bg-primary/10 text-primary',
								)}>
								{index + 1}
							</span>
							{index < steps.length - 1 ? (
								<span
									aria-hidden
									className='hidden h-px flex-1 bg-linear-to-r from-border to-transparent md:block'
								/>
							) : null}
							{index < steps.length - 1 ? (
								<ArrowRightIcon
									aria-hidden
									className='hidden size-3.5 shrink-0 text-muted-foreground md:block'
								/>
							) : null}
						</div>
						<div>
							<p className='text-sm font-semibold tracking-tight'>
								{step.label}
							</p>
							<p className='mt-1.5 text-xs leading-5 text-muted-foreground'>
								{step.detail}
							</p>
						</div>
					</li>
				))}
			</ol>
		</div>
	);
}
