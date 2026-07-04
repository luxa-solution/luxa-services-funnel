import {
	ArrowUpRightIcon,
	BellIcon,
	SearchIcon,
	ShieldCheckIcon,
} from 'lucide-react';

import { cn } from '@/lib/utils';

const metrics = [
	{ label: 'Active workflows', value: '24', trend: '6 in review' },
	{ label: 'Pending approvals', value: '7', trend: '2 overdue' },
	{ label: 'Monthly reports', value: 'Ready', trend: 'Auto-generated' },
];

const workflows = [
	{
		name: 'Enrollment batch — March cohort',
		owner: 'Admissions',
		status: 'In review',
	},
	{ name: 'Instructor payout run', owner: 'Finance', status: 'Approved' },
	{
		name: 'Quarterly operations report',
		owner: 'Operations',
		status: 'Scheduled',
	},
	{ name: 'New staff onboarding', owner: 'People', status: 'In progress' },
];

const statusStyles: Record<string, string> = {
	'In review': 'bg-chart-4/15 text-chart-4',
	Approved: 'bg-accent-teal/15 text-accent-teal',
	Scheduled: 'bg-primary/15 text-primary',
	'In progress': 'bg-accent-violet/15 text-accent-violet',
};

type DashboardMockupFrameProps = {
	className?: string;
};

export function DashboardMockupFrame({ className }: DashboardMockupFrameProps) {
	return (
		<div
			role='img'
			aria-label='Illustrative admin dashboard interface with workflow metrics, approval statuses, and role-based access indicators'
			className={cn(
				'overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[0_24px_80px_-32px_rgba(2,132,199,0.4),0_12px_48px_-24px_rgba(99,102,241,0.25)] ring-1 ring-white/5 ring-inset',
				className,
			)}>
			<div className='flex items-center justify-between border-b border-border/70 bg-popover/70 px-4 py-2.5 backdrop-blur-sm'>
				<div
					className='flex items-center gap-1.5'
					aria-hidden>
					<span className='size-2.5 rounded-full bg-border' />
					<span className='size-2.5 rounded-full bg-border' />
					<span className='size-2.5 rounded-full bg-border' />
				</div>
				<p className='text-xs font-medium text-muted-foreground'>
					Operations Overview
				</p>
				<div
					className='flex items-center gap-2 text-muted-foreground'
					aria-hidden>
					<SearchIcon className='size-3.5' />
					<BellIcon className='size-3.5' />
				</div>
			</div>

			<div className='space-y-4 p-4 md:p-5'>
				<div className='flex flex-wrap items-center justify-between gap-2'>
					<div className='flex items-center gap-2 text-xs text-muted-foreground'>
						<ShieldCheckIcon
							className='size-3.5 text-primary'
							aria-hidden
						/>
						<span>Signed in as</span>
						<span className='rounded-md bg-primary/10 px-1.5 py-0.5 font-medium text-primary'>
							Admin
						</span>
					</div>
					<div
						className='flex gap-1.5 text-[10px] font-medium text-muted-foreground'
						aria-hidden>
						<span className='rounded-md border border-border/80 px-1.5 py-0.5'>
							Manager
						</span>
						<span className='rounded-md border border-border/80 px-1.5 py-0.5'>
							Staff
						</span>
						<span className='rounded-md border border-border/80 px-1.5 py-0.5'>
							Viewer
						</span>
					</div>
				</div>

				<div className='grid grid-cols-3 gap-3'>
					{metrics.map((metric) => (
						<div
							key={metric.label}
							className='rounded-xl border border-border/70 bg-background/60 p-3'>
							<p className='truncate text-[11px] text-muted-foreground'>
								{metric.label}
							</p>
							<p className='mt-1 text-lg font-semibold tracking-tight'>
								{metric.value}
							</p>
							<p className='mt-0.5 flex items-center gap-1 truncate text-[10px] text-muted-foreground'>
								<ArrowUpRightIcon
									className='size-2.5 text-primary'
									aria-hidden
								/>
								{metric.trend}
							</p>
						</div>
					))}
				</div>

				<div className='overflow-hidden rounded-xl border border-border/70 bg-background/60'>
					<div className='flex items-center justify-between border-b border-border/70 px-3 py-2'>
						<p className='text-xs font-semibold'>Workflow status</p>
						<p className='text-[10px] text-muted-foreground'>Updated live</p>
					</div>
					<ul className='divide-y divide-border/60'>
						{workflows.map((workflow) => (
							<li
								key={workflow.name}
								className='flex items-center justify-between gap-3 px-3 py-2'>
								<div className='min-w-0'>
									<p className='truncate text-xs font-medium'>
										{workflow.name}
									</p>
									<p className='text-[10px] text-muted-foreground'>
										{workflow.owner}
									</p>
								</div>
								<span
									className={cn(
										'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium',
										statusStyles[workflow.status],
									)}>
									{workflow.status}
								</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}
