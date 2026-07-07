import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon, CalendarClockIcon, MailIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { mailtoHref, site } from '@/data/site';
import { cn } from '@/lib/utils';

type ConversionPanelProps = {
	className?: string;
};

/**
 * Immediate conversion strip, three ways to act right now: discuss the build,
 * schedule a call, or email. Sits directly under the homepage hero. A blurred
 * product screenshot runs behind the glass for atmosphere.
 */
export function ConversionPanel({ className }: ConversionPanelProps) {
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
						Ready to map the system?
					</h2>
					<p className='mt-1 text-sm leading-6 text-muted-foreground'>
						Send the first details, schedule a call, or ask about a build.
					</p>
				</div>
				<div className='flex flex-col gap-3 sm:flex-row sm:items-center'>
					<Button
						className='h-10 px-5 text-sm font-semibold shadow-[0_0_20px_-6px_rgba(56,189,248,0.5)]'
						render={<Link href={site.primaryCTA.href} />}>
						{site.primaryCTA.label}
						<ArrowRightIcon data-icon='inline-end' />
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
						Schedule a call
					</Button>
					<Button
						variant='ghost'
						className='h-10 px-4 text-sm font-medium text-muted-foreground hover:text-foreground'
						render={<a href={mailtoHref} />}>
						<MailIcon data-icon='inline-start' />
						Email Luxa
					</Button>
				</div>
			</div>
		</div>
	);
}
