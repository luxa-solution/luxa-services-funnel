import {
	AwardIcon,
	CheckCircle2Icon,
	CircleIcon,
	PlayIcon,
} from 'lucide-react';

import { cn } from '@/lib/utils';

const modules = [
	{ name: '1. Program Orientation', done: true },
	{ name: '2. Core Foundations', done: true },
	{ name: '3. Applied Practice', done: true },
	{ name: '4. Assessment Basics', done: false, current: true },
	{ name: '5. Final Certification', done: false },
];

type LMSPreviewFrameProps = {
	className?: string;
};

export function LMSPreviewFrame({ className }: LMSPreviewFrameProps) {
	return (
		<div
			role='img'
			aria-label='Illustrative learner portal interface with course modules, video lesson, progress tracking, and certificate status'
			className={cn(
				'overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[0_24px_80px_-32px_rgba(2,132,199,0.4),0_12px_48px_-24px_rgba(99,102,241,0.25)] ring-1 ring-white/5 ring-inset',
				className,
			)}>
			<div className='flex items-center justify-between border-b border-border/70 bg-popover/70 px-4 py-2.5'>
				<div
					className='flex items-center gap-1.5'
					aria-hidden>
					<span className='size-2.5 rounded-full bg-border' />
					<span className='size-2.5 rounded-full bg-border' />
					<span className='size-2.5 rounded-full bg-border' />
				</div>
				<p className='text-xs font-medium text-muted-foreground'>
					Student Portal
				</p>
				<span
					className='rounded-md bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary'
					aria-hidden>
					Student
				</span>
			</div>

			<div className='grid gap-4 p-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:p-5'>
				{/* Module list */}
				<div className='rounded-xl border border-border/70 bg-background/60 p-3'>
					<p className='text-xs font-semibold'>Course modules</p>
					<ul className='mt-2 space-y-1.5'>
						{modules.map((module) => (
							<li
								key={module.name}
								className={cn(
									'flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px]',
									module.current
										? 'bg-primary/10 font-medium text-primary'
										: 'text-muted-foreground',
								)}>
								{module.done ? (
									<CheckCircle2Icon
										className='size-3.5 shrink-0 text-accent-teal'
										aria-hidden
									/>
								) : (
									<CircleIcon
										className='size-3.5 shrink-0 opacity-60'
										aria-hidden
									/>
								)}
								<span className='truncate'>{module.name}</span>
							</li>
						))}
					</ul>
				</div>

				{/* Lesson area */}
				<div className='flex flex-col gap-3'>
					<div className='flex aspect-video items-center justify-center rounded-xl border border-border/70 bg-background/80'>
						<span className='inline-flex size-11 items-center justify-center rounded-full border border-primary/30 bg-primary/15 text-primary'>
							<PlayIcon
								className='size-4 translate-x-px'
								aria-hidden
							/>
						</span>
					</div>
					<div className='rounded-xl border border-border/70 bg-background/60 p-3'>
						<div className='flex items-center justify-between text-[11px]'>
							<p className='font-medium'>Course progress</p>
							<p className='text-muted-foreground'>62%</p>
						</div>
						<div
							className='mt-2 h-1.5 overflow-hidden rounded-full bg-muted'
							aria-hidden>
							<div className='h-full w-[62%] rounded-full bg-linear-to-r from-primary to-accent-teal' />
						</div>
					</div>
					<div className='flex items-center justify-between rounded-xl border border-border/70 bg-background/60 px-3 py-2.5'>
						<div className='flex items-center gap-2 text-[11px] text-muted-foreground'>
							<AwardIcon
								className='size-3.5 text-chart-4'
								aria-hidden
							/>
							Certificate issued on completion
						</div>
						<span className='text-[10px] font-medium text-muted-foreground'>
							Quiz 4 pending
						</span>
					</div>
				</div>
			</div>
		</div>
	);
}
