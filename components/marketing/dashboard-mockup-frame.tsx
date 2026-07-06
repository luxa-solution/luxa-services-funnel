import {
	ArrowUpRightIcon,
	BellIcon,
	CheckCircle2Icon,
	SearchIcon,
	ShieldCheckIcon,
} from 'lucide-react';

import { cn } from '@/lib/utils';

const metrics = [
	{ label: 'Active workflows', value: 'Live', trend: 'Reviewed daily' },
	{ label: 'Approvals queue', value: 'Queued', trend: 'Escalations visible' },
	{ label: 'Monthly reports', value: 'Ready', trend: 'Auto-generated' },
];

const workflows = [
	{
		name: 'Enrollment batch, March cohort',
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
		<div className={cn('relative', className)}>
			<div
				aria-hidden
				className='pointer-events-none absolute -inset-6 rounded-[2rem] bg-[radial-gradient(26rem_16rem_at_50%_18%,color-mix(in_oklch,var(--primary)_14%,transparent),transparent_72%),radial-gradient(20rem_14rem_at_88%_80%,color-mix(in_oklch,var(--accent-violet)_10%,transparent),transparent_70%)]'
			/>
			<div
				role='img'
				aria-label='Illustrative admin dashboard interface with workflow statuses, approval logs, reporting, and role-based access indicators'
				className='relative overflow-visible rounded-2xl border border-border/80 bg-card shadow-[0_24px_80px_-32px_rgba(2,132,199,0.4),0_12px_48px_-24px_rgba(99,102,241,0.25)] ring-1 ring-white/5 ring-inset'>
				<div className='absolute -right-3 -top-5 z-20 hidden items-center gap-3 rounded-2xl border border-primary/20 bg-popover/90 px-4 py-3 shadow-[0_18px_48px_-24px_rgba(56,189,248,0.65)] backdrop-blur-md sm:flex'>
					<span className='flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-teal/15 text-accent-teal ring-1 ring-accent-teal/25'>
						<CheckCircle2Icon
							className='size-4'
							aria-hidden
						/>
					</span>
					<span>
						<span className='block text-xs font-semibold text-foreground'>
							Approval logged
						</span>
						<span className='block text-[11px] text-muted-foreground'>
							Audit trail updated
						</span>
					</span>
				</div>

				<div className='overflow-hidden rounded-2xl bg-card'>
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
									<p className='mt-1 text-base font-semibold tracking-tight md:text-lg'>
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

				<div className='absolute -bottom-5 left-6 hidden rounded-full border border-primary/20 bg-popover/90 px-4 py-2 text-xs font-semibold text-secondary-foreground shadow-[0_16px_40px_-24px_rgba(56,189,248,0.75)] backdrop-blur-md sm:block'>
					<span className='inline-flex items-center gap-2'>
						<ShieldCheckIcon
							className='size-3.5 text-accent-violet'
							aria-hidden
						/>
						Role-based access
					</span>
				</div>
			</div>
		</div>
	);
}
