import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon, CalendarClockIcon, MailIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { conversionPanelCopy, localizedSite } from '@/data/localized';
import { mailtoHref, site } from '@/data/site';
import { getServerLocale } from '@/lib/locale-server';
import { cn } from '@/lib/utils';

type ConversionPanelProps = {
	className?: string;
};

/**
 * Immediate conversion strip, three ways to act right now: discuss the build,
 * schedule a call, or email. Sits directly under the homepage hero. A blurred
 * product screenshot runs behind the glass for atmosphere.
 */
export async function ConversionPanel({ className }: ConversionPanelProps) {
	const locale = await getServerLocale();
	const copy = conversionPanelCopy[locale];
	const cta = localizedSite[locale];

	return (
		<div
			className={cn(
				'relative overflow-hidden border-y border-border/60',
				className,
			)}>
			{/* Blurred product atmosphere behind the glass */}
			<div
				aria-hidden
				className='pointer-events-none absolute inset-0 opacity-25'>
				<Image
					src='/images/luxa-showcase1.png'
					alt=''
					fill
					sizes='100vw'
					className='scale-110 object-cover blur-2xl'
				/>
			</div>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-0 bg-linear-to-r from-background via-background/80 to-background/60'
			/>
			<div className='relative mx-auto flex w-full max-w-6xl flex-col gap-5 px-6 py-7 md:flex-row md:items-center md:justify-between md:py-8'>
				<div className='max-w-md'>
					<h2 className='text-lg font-semibold tracking-tight'>
						{copy.title}
					</h2>
					<p className='mt-1 text-sm leading-6 text-muted-foreground'>
						{copy.description}
					</p>
				</div>
				<div className='flex flex-col gap-3 sm:flex-row sm:items-center'>
					<Button
						className='h-10 px-5 text-sm font-semibold shadow-[0_0_20px_-6px_color-mix(in_oklch,var(--primary)_50%,transparent)]'
						render={<Link href={cta.primaryCTA.href} />}>
						{cta.primaryCTA.label}
						<ArrowRightIcon
							data-icon='inline-end'
							className='rtl-flip'
						/>
					</Button>
					<Button
						variant='outline'
						className='h-10 px-5 text-sm font-medium'
						render={
							<a
								href={site.contact.calendlyUrl}
								target='_blank'
								rel='noopener noreferrer'
							/>
						}>
						<CalendarClockIcon data-icon='inline-start' />
						{copy.scheduleCall}
					</Button>
					<Button
						variant='ghost'
						className='h-10 px-4 text-sm font-medium text-muted-foreground hover:text-foreground'
						render={<a href={mailtoHref} />}>
						<MailIcon data-icon='inline-start' />
						{copy.emailLuxa}
					</Button>
				</div>
			</div>
		</div>
	);
}
