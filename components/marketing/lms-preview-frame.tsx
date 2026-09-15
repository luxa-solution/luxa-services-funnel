import {
	AwardIcon,
	CheckCircle2Icon,
	CircleIcon,
	PlayIcon,
} from 'lucide-react';

import { mockupCopy } from '@/data/localized';
import type { Locale } from '@/lib/locale';
import { cn } from '@/lib/utils';

type LMSPreviewFrameProps = {
	className?: string;
	locale?: Locale;
};

export function LMSPreviewFrame({
	className,
	locale = 'en',
}: LMSPreviewFrameProps) {
	const copy = mockupCopy[locale];

	return (
		<div
			role='img'
			aria-label={copy.lmsAria}
			className={cn(
				'overflow-hidden rounded-none border border-border/80 bg-card shadow-[0_24px_80px_-32px_color-mix(in_oklch,var(--primary)_40%,transparent)] ring-1 ring-foreground/5 ring-inset',
				className,
			)}>
			<div className='flex items-center justify-between border-b border-border/70 bg-popover/70 px-4 py-2.5'>
				<div
					className='flex items-center gap-1.5'
					aria-hidden>
					<span className='size-2.5 rounded-none bg-border' />
					<span className='size-2.5 rounded-none bg-border' />
					<span className='size-2.5 rounded-none bg-border' />
				</div>
				<p className='text-xs font-medium text-muted-foreground'>
					{copy.studentPortal}
				</p>
				<span
					className='rounded-none bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary'
					aria-hidden>
					{copy.student}
				</span>
			</div>

			<div className='grid gap-4 p-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:p-5'>
				{/* Module list */}
				<div className='rounded-none border border-border/70 bg-background/60 p-3'>
					<p className='text-xs font-semibold'>{copy.courseModules}</p>
					<ul className='mt-2 space-y-1.5'>
						{copy.modules.map((module) => (
							<li
								key={module.name}
								className={cn(
									'flex items-center gap-2 rounded-none px-2 py-1.5 text-[11px]',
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
					<div className='flex aspect-video items-center justify-center rounded-none border border-border/70 bg-background/80'>
						<span className='inline-flex size-11 items-center justify-center rounded-none border border-primary/30 bg-primary/15 text-primary'>
							<PlayIcon
								className='size-4 translate-x-px'
								aria-hidden
							/>
						</span>
					</div>
					<div className='rounded-none border border-border/70 bg-background/60 p-3'>
						<div className='flex items-center justify-between text-[11px]'>
							<p className='font-medium'>{copy.courseProgress}</p>
							<p className='text-muted-foreground'>62%</p>
						</div>
						<div
							className='mt-2 h-1.5 overflow-hidden rounded-none bg-muted'
							aria-hidden>
							<div className='h-full w-[62%] rounded-none bg-linear-to-r from-primary to-accent-teal' />
						</div>
					</div>
					<div className='flex items-center justify-between rounded-none border border-border/70 bg-background/60 px-3 py-2.5'>
						<div className='flex items-center gap-2 text-[11px] text-muted-foreground'>
							<AwardIcon
								className='size-3.5 text-chart-4'
								aria-hidden
							/>
							{copy.certificateIssued}
						</div>
						<span className='text-[10px] font-medium text-muted-foreground'>
							{copy.quizPending}
						</span>
					</div>
				</div>
			</div>
		</div>
	);
}
