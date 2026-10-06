'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
	readBookingPrefill,
	saveBookingPrefill,
} from '@/lib/leads/booking-prefill';
import {
	ArrowRightIcon,
	CalendarDaysIcon,
	ArrowUpRightIcon,
	CheckIcon,
} from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { enquiryCopy } from '@/data/audit';
import { site } from '@/data/site';
import { useLocale } from '@/lib/locale-context';
import { useTheme } from '@/lib/theme-context';
import { getAnalyticsContext } from '@/lib/analytics/context';
import { trackAnalyticsEvent } from '@/lib/analytics/client';

type Prefill = { name?: string; email?: string };
declare global {
	interface Window {
		Calendly?: {
			initInlineWidget: (options: {
				url: string;
				parentElement: HTMLElement;
				prefill: Prefill;
			}) => void;
		};
	}
}

let scriptPromise: Promise<void> | undefined;
function loadCalendar() {
	if (window.Calendly) return Promise.resolve();
	if (!scriptPromise) {
		scriptPromise = new Promise<void>((resolve, reject) => {
			const script = document.createElement('script');
			script.src = 'https://assets.calendly.com/assets/external/widget.js';
			script.async = true;
			const fail = () => {
				window.clearTimeout(timeout);
				script.remove();
				scriptPromise = undefined;
				reject(new Error('Calendar unavailable'));
			};
			const timeout = window.setTimeout(fail, 12000);
			script.onload = () => {
				window.clearTimeout(timeout);
				resolve();
			};
			script.onerror = fail;
			document.head.appendChild(script);
		});
	}
	return scriptPromise;
}

export function BookingCalendar({ name, email }: Prefill) {
	const { locale } = useLocale();
	const { resolvedTheme } = useTheme();
	const copy = enquiryCopy[locale];
	const container = useRef<HTMLDivElement>(null);
	const [attempt, setAttempt] = useState(0);
	const [status, setStatus] = useState<'loading' | 'ready' | 'slow' | 'booked'>(
		'loading',
	);
	const context = useRef<ReturnType<typeof getAnalyticsContext>>(null!);
	const opened = useRef(false);
	const completed = useRef(false);
	useEffect(() => {
		context.current = getAnalyticsContext(locale, resolvedTheme);
	}, [locale, resolvedTheme]);
	useEffect(() => {
		const element = container.current;
		if (!element) return;
		let cancelled = false;
		if (!opened.current) {
			opened.current = true;
			trackAnalyticsEvent('booking_opened', context.current);
		}
		const timer = window.setTimeout(
			() => setStatus((current) => (current === 'loading' ? 'slow' : current)),
			12000,
		);
		function message(event: MessageEvent) {
			const frame = element?.querySelector('iframe');
			if (
				event.origin !== 'https://calendly.com' ||
				!frame ||
				event.source !== frame.contentWindow
			)
				return;
			const eventName = event.data?.event;
			if (eventName === 'calendly.event_scheduled') {
				saveBookingPrefill({});
				setStatus('booked');
				if (!completed.current) {
					completed.current = true;
					trackAnalyticsEvent('booking_completed', context.current);
				}
			} else if (
				[
					'calendly.profile_page_viewed',
					'calendly.event_type_viewed',
					'calendly.date_and_time_selected',
				].includes(eventName)
			) {
				setStatus((current) => (current === 'booked' ? current : 'ready'));
			}
		}
		window.addEventListener('message', message);
		loadCalendar()
			.then(() => {
				if (cancelled) return;
				if (!window.Calendly) {
					setStatus('slow');
					return;
				}
				element.replaceChildren();
				window.Calendly.initInlineWidget({
					url: site.contact.calendlyUrl,
					parentElement: element,
					prefill: name || email ? { name, email } : readBookingPrefill(),
				});
				const frame = element.querySelector('iframe');
				if (frame) frame.title = copy.book;
			})
			.catch(() => {
				if (!cancelled) setStatus('slow');
			});
		return () => {
			cancelled = true;
			window.clearTimeout(timer);
			window.removeEventListener('message', message);
			element.replaceChildren();
		};
	}, [attempt, name, email, copy.book]);

	const waiting = status === 'loading' || status === 'slow';
	return (
		<div className='relative min-w-0'>
			{status === 'loading' && (
				<div className='p-6 sm:p-10' role='status'>
					<div className='flex items-start gap-4'>
						<span className='flex size-12 shrink-0 items-center justify-center rounded-none bg-primary/10 text-brand-readable'>
							<CalendarDaysIcon className='size-6' aria-hidden />
						</span>
						<div>
							<h2 className='text-xl font-semibold tracking-tight'>
								{copy.calendarTitle}
							</h2>
							<p className='mt-2 text-sm leading-6 text-muted-foreground'>
								{copy.calendarHint}
							</p>
							<span className='sr-only'>{copy.loading}</span>
						</div>
					</div>
					<div
						aria-hidden
						className='mt-8 grid gap-8 motion-safe:animate-pulse sm:grid-cols-[1.4fr_1fr]'
					>
						<div className='rounded-none border border-border bg-background/50 p-5 sm:p-7'>
							<div className='mb-8 flex justify-between'>
								<span className='h-4 w-28 rounded-none bg-muted' />
								<span className='h-4 w-12 rounded-none bg-muted' />
							</div>
							<div className='grid grid-cols-7 gap-3'>
								{Array.from({ length: 35 }, (_, i) => (
									<span
										key={i}
										className='aspect-square max-h-10 rounded-none bg-muted/80'
									/>
								))}
							</div>
						</div>
						<div className='hidden space-y-4 sm:block'>
							<span className='mb-7 block h-4 w-32 rounded-none bg-muted' />
							{Array.from({ length: 5 }, (_, i) => (
								<div
									key={i}
									className='h-12 rounded-none border border-border bg-background/50'
								/>
							))}
						</div>
					</div>
				</div>
			)}
			{status === 'slow' && (
				<div
					role='status'
					className='flex min-h-80 flex-col items-center justify-center px-6 py-12 text-center'
				>
					<span className='mb-5 flex size-14 items-center justify-center rounded-none bg-primary/10 text-brand-readable'>
						<CalendarDaysIcon className='size-7' aria-hidden />
					</span>
					<h2 className='text-2xl font-semibold tracking-tight'>
						{copy.calendarUnavailable}
					</h2>
					<p className='mt-3 max-w-md text-sm leading-6 text-muted-foreground'>
						{copy.slow}
					</p>
					<Button
						className='mt-6 min-h-11 px-5'
						variant='outline'
						onClick={() => {
							setStatus('loading');
							setAttempt((value) => value + 1);
						}}
					>
						{copy.retry}
					</Button>
				</div>
			)}
			{status === 'booked' && (
				<div
					role='status'
					className='flex items-start gap-4 border-b border-border p-6'
				>
					<span className='flex size-10 shrink-0 items-center justify-center rounded-none bg-primary/10 text-brand-readable'>
						<CheckIcon className='size-5' aria-hidden />
					</span>
					<div>
						<h2 className='font-semibold'>{copy.booked}</h2>
						<p className='mt-1 text-sm text-muted-foreground'>
							{copy.bookedDescription}
						</p>
					</div>
				</div>
			)}
			<div
				ref={container}
				aria-hidden={waiting || undefined}
				inert={waiting}
				className={cn(
					'h-[680px] w-full min-w-0',
					waiting && 'pointer-events-none absolute inset-0 opacity-0',
				)}
			/>
			<div className='relative flex justify-end border-t border-border bg-background/30 px-6 py-3'>
				<a
					href={site.contact.calendlyUrl}
					target='_blank'
					rel='noopener noreferrer'
					className='inline-flex min-h-11 items-center gap-2 rounded-none text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring'
				>
					{copy.external}
					<ArrowUpRightIcon className='size-4' aria-hidden />
				</a>
			</div>
		</div>
	);
}

export function BookingButton({
	name,
	email,
	className,
}: Prefill & { className?: string }) {
	const { locale } = useLocale();
	const { resolvedTheme } = useTheme();
	return (
		<Link
			className={cn(buttonVariants(), className)}
			href='/book-call'
			onClick={(event) => {
				saveBookingPrefill({ name, email });
				if (event.currentTarget.closest('[data-analytics-section="hero"]')) {
					trackAnalyticsEvent('hero_cta_clicked', {
						...getAnalyticsContext(locale, resolvedTheme),
						cta_label: 'book_call',
					});
				}
			}}
		>
			{enquiryCopy[locale].book}
			<ArrowRightIcon className='rtl-flip' aria-hidden />
		</Link>
	);
}
