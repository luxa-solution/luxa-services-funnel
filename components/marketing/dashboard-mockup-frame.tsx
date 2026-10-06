import {
	ArrowUpRightIcon,
	BellIcon,
	CheckCircle2Icon,
	SearchIcon,
	ShieldCheckIcon,
} from 'lucide-react';

import { mockupCopy } from '@/data/localized';
import type { Locale } from '@/lib/locale';
import { cn } from '@/lib/utils';

const statusStyles: Record<string, string> = {
	'In review': 'bg-chart-4/15 text-chart-4',
	'قيد المراجعة': 'bg-chart-4/15 text-chart-4',
	Approved: 'bg-accent-teal/15 text-accent-teal',
	معتمد: 'bg-accent-teal/15 text-accent-teal',
	Scheduled: 'bg-primary/15 text-primary',
	مجدول: 'bg-primary/15 text-primary',
	'In progress': 'bg-primary/15 text-primary',
	'قيد التنفيذ': 'bg-primary/15 text-primary',
};

type DashboardMockupFrameProps = {
	className?: string;
	locale?: Locale;
};

export function DashboardMockupFrame({
	className,
	locale = 'en',
}: DashboardMockupFrameProps) {
	const copy = mockupCopy[locale];

	return (
		<div className={cn('relative', className)}>
			<div
				aria-hidden
				className='pointer-events-none absolute -inset-6 rounded-none bg-[radial-gradient(26rem_16rem_at_50%_18%,color-mix(in_oklch,var(--primary)_14%,transparent),transparent_72%),radial-gradient(20rem_14rem_at_88%_80%,color-mix(in_oklch,var(--primary)_8%,transparent),transparent_70%)]'
			/>
			<div
				role='img'
				aria-label={copy.dashboardAria}
				className='relative overflow-visible rounded-none border border-border/80 bg-card shadow-[0_24px_80px_-32px_color-mix(in_oklch,var(--primary)_40%,transparent)] ring-1 ring-foreground/5 ring-inset'>
				<div className='absolute -right-3 -top-5 z-20 hidden items-center gap-3 rounded-none border border-primary/20 bg-popover/90 px-4 py-3 shadow-[0_18px_48px_-24px_color-mix(in_oklch,var(--primary)_65%,transparent)] backdrop-blur-md sm:flex'>
					<span className='flex size-8 shrink-0 items-center justify-center rounded-none bg-accent-teal/15 text-accent-teal ring-1 ring-accent-teal/25'>
						<CheckCircle2Icon
							className='size-4'
							aria-hidden
						/>
					</span>
					<span>
						<span className='block text-xs font-semibold text-foreground'>
							{copy.approvalLogged}
						</span>
						<span className='block text-[11px] text-muted-foreground'>
							{copy.auditTrailUpdated}
						</span>
					</span>
				</div>

				<div className='overflow-hidden rounded-none bg-card'>
					<div className='flex items-center justify-between border-b border-border/70 bg-popover/70 px-4 py-2.5 backdrop-blur-sm'>
						<div
							className='flex items-center gap-1.5'
							aria-hidden>
							<span className='size-2.5 rounded-none bg-border' />
							<span className='size-2.5 rounded-none bg-border' />
							<span className='size-2.5 rounded-none bg-border' />
						</div>
						<p className='text-xs font-medium text-muted-foreground'>
							{copy.operationsOverview}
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
								<span>{copy.signedInAs}</span>
								<span className='rounded-none bg-primary/10 px-1.5 py-0.5 font-medium text-primary'>
									{copy.admin}
								</span>
							</div>
							<div
								className='flex gap-1.5 text-[10px] font-medium text-muted-foreground'
								aria-hidden>
								<span className='rounded-none border border-border/80 px-1.5 py-0.5'>
									{copy.manager}
								</span>
								<span className='rounded-none border border-border/80 px-1.5 py-0.5'>
									{copy.staff}
								</span>
								<span className='rounded-none border border-border/80 px-1.5 py-0.5'>
									{copy.viewer}
								</span>
							</div>
						</div>

						<div className='grid grid-cols-3 gap-3'>
							{copy.metrics.map((metric) => (
								<div
									key={metric.label}
									className='rounded-none border border-border/70 bg-background/60 p-3'>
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

						<div className='overflow-hidden rounded-none border border-border/70 bg-background/60'>
							<div className='flex items-center justify-between border-b border-border/70 px-3 py-2'>
								<p className='text-xs font-semibold'>{copy.workflowStatus}</p>
								<p className='text-[10px] text-muted-foreground'>
									{copy.updatedLive}
								</p>
							</div>
							<ul className='divide-y divide-border/60'>
								{copy.workflows.map((workflow) => (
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
												'shrink-0 rounded-none px-2 py-0.5 text-[10px] font-medium',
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

				<div className='absolute -bottom-5 left-6 hidden rounded-none border border-primary/20 bg-popover/90 px-4 py-2 text-xs font-semibold text-secondary-foreground shadow-[0_16px_40px_-24px_color-mix(in_oklch,var(--primary)_75%,transparent)] backdrop-blur-md sm:block'>
					<span className='inline-flex items-center gap-2'>
						<ShieldCheckIcon
							className='size-3.5 text-primary'
							aria-hidden
						/>
						{copy.roleBasedAccess}
					</span>
				</div>
			</div>
		</div>
	);
}
