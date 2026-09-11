'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
	readBookingPrefill,
	saveBookingPrefill,
} from '@/lib/leads/booking-prefill';
import { ArrowRightIcon } from 'lucide-react';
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

	return (
		<div className='min-w-0'>
			<div aria-live='polite' className='px-4 text-sm text-muted-foreground'>
				{status === 'loading' && <p>{copy.loading}</p>}
				{status === 'slow' && <p>{copy.slow}</p>}
				{status === 'booked' && (
					<p className='py-4 font-medium text-foreground'>
						{copy.booked} {copy.bookedDescription}
					</p>
				)}
			</div>
			<div className='flex flex-wrap items-center gap-4 border-t border-border p-4 text-sm'>
				{status === 'slow' && (
					<Button
						variant='outline'
						onClick={() => {
							setStatus('loading');
							setAttempt((value) => value + 1);
						}}
					>
						{copy.retry}
					</Button>
				)}
				<a
					href={site.contact.calendlyUrl}
					target='_blank'
					rel='noopener noreferrer'
					className='rounded-sm underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring'
				>
					{copy.external}
				</a>
			</div>
			<div
				ref={container}
				className={
					status === 'slow'
						? 'h-[320px] w-full min-w-0'
						: 'h-[680px] w-full min-w-0'
				}
			/>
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
