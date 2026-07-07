import { CalendarClockIcon, MailIcon } from 'lucide-react';

import { CTAButtonGroup } from '@/components/marketing/cta-button-group';
import { mailtoHref, site } from '@/data/site';
import { cn } from '@/lib/utils';

type BookingCTAProps = {
	title?: string;
	description?: string;
	showSecondary?: boolean;
	className?: string;
};

export function BookingCTA({
	title = 'Not sure what your system needs yet?',
	description = "Tell us what you want to build and we'll help map the right next step: a fresh platform, a rebuild, or a deeper Platform Audit before any code is written.",
	showSecondary = true,
	className,
}: BookingCTAProps) {
	return (
		<div
			className={cn(
				'gradient-border-panel surface-liquid-glass relative overflow-hidden rounded-3xl p-8 md:p-12',
				className,
			)}>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-0 bg-[radial-gradient(36rem_18rem_at_50%_-20%,rgba(56,189,248,0.16),transparent_65%),radial-gradient(28rem_14rem_at_85%_110%,rgba(99,102,241,0.1),transparent_70%)]'
			/>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-0 bg-dot-matrix mask-fade-b opacity-40'
			/>
			<div className='relative flex flex-col items-start gap-6 md:max-w-2xl'>
				<h2 className='text-2xl font-semibold tracking-tight text-balance md:text-3xl'>
					{title}
				</h2>
				<p className='text-base leading-7 text-muted-foreground'>
					{description}
				</p>
				<CTAButtonGroup
					primaryCTA={site.primaryCTA}
					secondaryCTA={showSecondary ? site.secondaryCTA : undefined}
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
						Schedule a call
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
