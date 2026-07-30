import Link from 'next/link';
import { ArrowRightIcon, CalendarClockIcon, CheckIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { funnelCopy } from '@/data/funnel';
import { localizedSite } from '@/data/localized';
import { site } from '@/data/site';
import { getServerLocale } from '@/lib/locale-server';
import { cn } from '@/lib/utils';

type BookingCTAProps = {
	title?: string;
	description?: string;
	showSecondary?: boolean;
	className?: string;
};

export async function BookingCTA({
	title,
	description,
	showSecondary = true,
	className,
}: BookingCTAProps) {
	const locale = await getServerLocale();
	const copy = funnelCopy[locale].booking;
	const cta = localizedSite[locale].primaryCTA;

	return (
		<div
			className={cn(
				'relative overflow-hidden rounded-3xl bg-foreground px-7 py-9 text-background md:px-10 md:py-12',
				className,
			)}>
			<div
				aria-hidden
				className='absolute inset-y-0 start-0 w-1 bg-primary'
			/>
			<div className='relative grid gap-9 lg:grid-cols-[minmax(0,7fr)_minmax(17rem,4fr)] lg:items-end lg:gap-16'>
				<div>
					<p className='text-xs font-semibold tracking-[0.14em] text-background/60 uppercase'>
						{copy.eyebrow}
					</p>
					<h2 className='mt-3 max-w-3xl text-2xl font-semibold tracking-tight text-balance md:text-4xl'>
						{title ?? copy.title}
					</h2>
					<p className='mt-4 max-w-2xl text-sm leading-6 text-background/70 md:text-base md:leading-7'>
						{description ?? copy.description}
					</p>
					<ul className='mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6'>
						{copy.points.map((point) => (
							<li
								key={point}
								className='flex items-center gap-2 text-sm font-medium'>
								<CheckIcon
									className='size-4 text-primary'
									aria-hidden
								/>
								{point}
							</li>
						))}
					</ul>
				</div>

				<div className='flex flex-col items-start gap-4 lg:items-stretch'>
					<Button
						size='lg'
						className='h-12 w-full bg-background px-6 text-sm font-semibold text-foreground hover:bg-background/90'
						render={<Link href={cta.href} />}>
						{copy.primary}
						<ArrowRightIcon
							data-icon='inline-end'
							className='rtl-flip'
						/>
					</Button>
					{showSecondary ? (
						<p className='text-sm text-background/65'>
							{copy.schedulePrefix}{' '}
							<a
								href={site.contact.calendlyUrl}
								target='_blank'
								rel='noopener noreferrer'
								className='inline-flex items-center gap-1.5 rounded-sm font-semibold text-background underline decoration-background/30 underline-offset-4 outline-none hover:decoration-background focus-visible:ring-3 focus-visible:ring-background/40'>
								<CalendarClockIcon
									className='size-4'
									aria-hidden
								/>
								{copy.schedule}
							</a>
						</p>
					) : null}
				</div>
			</div>
		</div>
	);
}
