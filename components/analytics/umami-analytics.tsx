'use client';

import * as React from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';

import { captureAttribution, parseAttribution, type Attribution } from '@/lib/analytics/attribution';
import { isAnalyticsEnabled, trackAnalyticsEvent } from '@/lib/analytics/client';
import { getAnalyticsContext } from '@/lib/analytics/context';
import { useLocale } from '@/lib/locale-context';
import { useTheme } from '@/lib/theme-context';

function getPlacement(element: Element) {
	if (element.closest('nav')) return 'navigation';
	if (element.closest('header')) return 'header';
	if (element.closest('footer')) return 'footer';
	if (element.closest('form')) return 'form';
	if (element.closest('aside')) return 'sidebar';
	return 'content';
}

export function UmamiAnalytics() {
	const pathname = usePathname();
	const { locale } = useLocale();
	const { resolvedTheme } = useTheme();
	const host = process.env.NEXT_PUBLIC_UMAMI_HOST_URL?.replace(/\/$/, '');
	const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
	const enabled = isAnalyticsEnabled() && Boolean(host && websiteId);
	const [ready, setReady] = React.useState(false);
	const landingAttributionRef = React.useRef<Attribution | null>(null);
	const active = enabled && ready;

	React.useEffect(() => {
		const incoming = parseAttribution(new URL(window.location.href), document.referrer);
		if (/^[a-f0-9]{12}$/.test(incoming.link_id ?? '') && /^cmp_[a-f0-9]{12}$/.test(incoming.campaign_id ?? '')) {
			landingAttributionRef.current = incoming;
		}
		captureAttribution();
	}, []);

	React.useEffect(() => {
		if (!active || pathname !== '/audit') return;
		const landing = landingAttributionRef.current;
		if (!landing?.campaign_id || !landing.link_id) return;
		const key = `luxa_campaign_arrival:${landing.link_id}`;
		try {
			if (window.sessionStorage.getItem(key)) return;
			const tracked = trackAnalyticsEvent('campaign_link_arrived', {
				...getAnalyticsContext(locale, resolvedTheme),
				campaign_id: landing.campaign_id,
				link_id: landing.link_id,
			});
			if (tracked) window.sessionStorage.setItem(key, '1');
		} catch {
			// Analytics must never interrupt the audit path.
		}
	}, [active, locale, pathname, resolvedTheme]);

	React.useEffect(() => {
		if (!active) return;
		const onClick = (event: MouseEvent) => {
			const anchor = (event.target as Element | null)?.closest('a');
			if (!anchor) return;

			const href = anchor.getAttribute('href') ?? '';
			const placement = getPlacement(anchor);
			const common = getAnalyticsContext(locale, resolvedTheme);

			if (href.startsWith('mailto:')) {
				trackAnalyticsEvent('email_clicked', { ...common, placement });
				return;
			}

			if (anchor.target === '_blank' && /calend/i.test(href)) {
				trackAnalyticsEvent('book_call_clicked', {
					...common,
					action: 'schedule_call',
					placement,
				});
				if (pathname === '/pricing') {
					trackAnalyticsEvent('pricing_cta_clicked', {
						...common,
						cta: 'schedule_call',
						placement,
					});
				}
				return;
			}

			if (href.startsWith('/audit')) {
				trackAnalyticsEvent('book_call_clicked', {
					...common,
					action: 'platform_audit',
					placement,
				});
				if (pathname === '/pricing') {
					trackAnalyticsEvent('pricing_cta_clicked', {
						...common,
						cta: 'platform_audit',
						placement,
					});
				}
			} else if (href.startsWith('/book-call')) {
				trackAnalyticsEvent('book_call_clicked', {
					...common,
					action: 'book_call_page',
					placement,
				});
			} else if (href.startsWith('/case-studies')) {
				trackAnalyticsEvent('case_study_clicked', { ...common, placement });
			}
		};

		document.addEventListener('click', onClick);
		return () => document.removeEventListener('click', onClick);
	}, [active, locale, pathname, resolvedTheme]);

	if (!enabled || !host || !websiteId) return null;

	return (
		<Script
			id='luxa-umami'
			src={`${host}/script.js`}
			data-website-id={websiteId}
			strategy='afterInteractive'
			onReady={() => setReady(true)}
		/>
	);
}
