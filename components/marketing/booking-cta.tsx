import Link from 'next/link';
import { ArrowRightIcon, CalendarClockIcon, CheckIcon } from 'lucide-react';

import { PointerField } from '@/components/marketing/pointer-field';
import { Button } from '@/components/ui/button';
import { funnelCopy } from '@/data/funnel';
import { localizedSite } from '@/data/localized';
import { enquiryCopy } from '@/data/audit';
import { getServerLocale } from '@/lib/locale-server';
import { cn } from '@/lib/utils';

type BookingCTAProps = {
	title?: string;
	description?: string;
	showSecondary?: boolean;
	secondaryHref?: string;
	className?: string;
};

export async function BookingCTA({
	title,
	description,
	showSecondary = true,
	secondaryHref = '/audit',
	className,
}: BookingCTAProps) {
	const locale = await getServerLocale();
	const copy = funnelCopy[locale].booking;
	const cta = localizedSite[locale].primaryCTA;

	return (
		<div
			data-marketing-component='booking-cta'
			className={cn(
				'relative isolate overflow-hidden border border-border bg-card px-6 py-7 shadow-[0_36px_120px_-72px_color-mix(in_oklch,var(--foreground)_65%,transparent)] md:px-10 md:py-10 lg:px-12 lg:py-12',
				className,
			)}
		>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-0 bg-grid-lines opacity-25'
			/>
			<div
				aria-hidden
				className='pointer-events-none absolute -end-20 -top-20 size-56 rotate-45 border border-primary/15'
			/>
			<div
				aria-hidden
				className='pointer-events-none absolute -end-8 -top-8 size-32 rotate-45 border border-primary/20'
			/>
			<div
				aria-hidden
				className='absolute end-0 top-0 size-8 border-b border-s border-border bg-background'
			/>
			<PointerField className='opacity-75' />

			<div className='relative'>
				<div className='flex items-center justify-between gap-4 border-b border-border/70 pb-4'>
					<p className='text-xs font-semibold tracking-[0.15em] text-primary uppercase'>
						{copy.eyebrow}
					</p>
					<p className='font-mono text-[10px] tracking-[0.12em] text-muted-foreground'>
						LUXA / AUDIT 01
					</p>
				</div>

				<div className='grid gap-10 pt-8 lg:grid-cols-[minmax(0,7fr)_minmax(20rem,4fr)] lg:items-end lg:gap-20'>
					<div>
						<h2 className='max-w-4xl text-[clamp(2.2rem,4.3vw,4.6rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance'>
							{title ?? copy.title}
						</h2>
						<p className='mt-5 max-w-2xl text-sm leading-6 text-muted-foreground md:text-base md:leading-7'>
							{description ?? copy.description}
						</p>
					</div>

					<div className='relative'>
						<ul className='divide-y divide-border/70 border-y border-border/70'>
							{copy.points.map((point, index) => (
								<li
									key={point}
									className='flex items-center gap-3 py-3 text-sm font-medium text-secondary-foreground'
								>
									<span className='font-mono text-[10px] text-primary'>
										0{index + 1}
									</span>
									{point}
									<CheckIcon
										className='ms-auto size-4 text-accent-teal'
										aria-hidden
									/>
								</li>
							))}
						</ul>

						<Button
							size='lg'
							className='group mt-5 h-13 w-full rounded-none px-6 text-sm font-semibold'
							render={<Link href={cta.href} />}
						>
							{copy.primary}
							<ArrowRightIcon
								data-icon='inline-end'
								className='rtl-flip ms-auto transition-transform group-hover:translate-x-1'
							/>
						</Button>

						{showSecondary ? (
							<p className='mt-4 text-xs text-muted-foreground'>
								<Link
									href={secondaryHref}
									className='inline-flex items-center gap-1.5 rounded-none font-semibold text-secondary-foreground underline decoration-border underline-offset-4 outline-none transition-colors hover:text-primary hover:decoration-primary focus-visible:ring-3 focus-visible:ring-ring/50'
								>
									<CalendarClockIcon className='size-3.5' aria-hidden />
									{enquiryCopy[locale].enquiryLink}
								</Link>
							</p>
						) : null}
					</div>
				</div>
			</div>
		</div>
	);
}
