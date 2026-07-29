import { CalendarClockIcon, MailIcon } from 'lucide-react';

import { CTAButtonGroup } from '@/components/marketing/cta-button-group';
import { localizedSite, marketingCopy } from '@/data/localized';
import { mailtoHref, site } from '@/data/site';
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
	const copy = marketingCopy[locale];
	const cta = localizedSite[locale];

	return (
		<div
			className={cn(
				'gradient-border-panel surface-liquid-glass relative overflow-hidden rounded-3xl p-8 md:p-12',
				className,
			)}>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-0 bg-[radial-gradient(36rem_18rem_at_50%_-20%,color-mix(in_oklch,var(--primary)_16%,transparent),transparent_65%),radial-gradient(28rem_14rem_at_85%_110%,color-mix(in_oklch,var(--primary)_8%,transparent),transparent_70%)]'
			/>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-0 bg-dot-matrix mask-fade-b opacity-40'
			/>
			<div className='relative flex flex-col items-start gap-6 md:max-w-2xl'>
				<h2 className='text-2xl font-semibold tracking-tight text-balance md:text-3xl'>
					{title ?? copy.booking.title}
				</h2>
				<p className='text-base leading-7 text-muted-foreground'>
					{description ?? copy.booking.description}
				</p>
				<CTAButtonGroup
					primaryCTA={cta.primaryCTA}
					secondaryCTA={showSecondary ? cta.secondaryCTA : undefined}
				/>
				<p className='flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground'>
					<a
						href={site.contact.calendlyUrl}
						target='_blank'
						rel='noopener noreferrer'
						className='inline-flex items-center gap-1.5 font-medium text-secondary-foreground underline-offset-4 transition-colors hover:text-primary hover:underline'>
						<CalendarClockIcon
							className='size-3.5'
							aria-hidden
						/>
						{copy.labels.scheduleCall}
					</a>
					<a
						href={mailtoHref}
						className='inline-flex items-center gap-1.5 font-medium text-secondary-foreground underline-offset-4 transition-colors hover:text-primary hover:underline'>
						<MailIcon
							className='size-3.5'
							aria-hidden
						/>
						{site.contact.email}
					</a>
				</p>
			</div>
		</div>
	);
}
