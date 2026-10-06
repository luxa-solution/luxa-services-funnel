'use client';

import * as React from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';

import {
	captureAttribution,
	parseAttribution,
	type Attribution,
} from '@/lib/analytics/attribution';
import {
	isAnalyticsEnabled,
	trackAnalyticsEvent,
	trackAnalyticsPageView,
} from '@/lib/analytics/client';
import { getAnalyticsContext } from '@/lib/analytics/context';
import {
	getCtaLabel,
	getOutboundLinkType,
	getUnreachedScrollMilestones,
} from '@/lib/analytics/engagement';
import type { CtaLabel, LandingSection } from '@/lib/analytics/events';
import { useLocale } from '@/lib/locale-context';
import { useTheme } from '@/lib/theme-context';

function isNavigationCta(anchor: HTMLAnchorElement, label: CtaLabel | null) {
	return Boolean(
		anchor.closest('nav') &&
		label &&
		['platform_audit', 'book_call', 'schedule_call'].includes(label),
	);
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
	const currentPathRef = React.useRef<string | null>(null);
	const pageViewSequenceRef = React.useRef(0);
	const localeRef = React.useRef(locale);
	const themeRef = React.useRef(resolvedTheme);
	const active = enabled && ready;

	React.useEffect(() => {
		localeRef.current = locale;
		themeRef.current = resolvedTheme;
	}, [locale, resolvedTheme]);

	React.useEffect(() => {
		const incoming = parseAttribution(
			new URL(window.location.href),
			document.referrer,
		);
		if (
			/^[a-f0-9]{12}$/.test(incoming.link_id ?? '') &&
			/^cmp_[a-f0-9]{12}$/.test(incoming.campaign_id ?? '')
		) {
			landingAttributionRef.current = incoming;
		} else {
			landingAttributionRef.current = null;
		}
		captureAttribution();
	}, [pathname]);

	React.useEffect(() => {
		if (!active || currentPathRef.current === pathname) return;
		currentPathRef.current = pathname;
		pageViewSequenceRef.current += 1;
		const pageViewKey = `${pageViewSequenceRef.current}:${pathname}`;
		trackAnalyticsPageView(pathname, { dedupeKey: pageViewKey });
		trackAnalyticsEvent(
			'page_view',
			getAnalyticsContext(localeRef.current, themeRef.current),
			{ dedupeKey: pageViewKey },
		);
	}, [active, pathname]);

	React.useEffect(() => {
		if (!active || pathname !== '/audit') return;
		const landing = landingAttributionRef.current;
		if (!landing?.campaign_id || !landing.link_id) return;
		const key = `luxa_campaign_arrival:${landing.link_id}`;
		try {
			if (window.sessionStorage.getItem(key)) return;
			const tracked = trackAnalyticsEvent('campaign_link_arrived', {
				...getAnalyticsContext(localeRef.current, themeRef.current),
				campaign_id: landing.campaign_id,
				link_id: landing.link_id,
			});
			if (tracked) window.sessionStorage.setItem(key, '1');
		} catch {
			// Analytics must never interrupt the audit path.
		}
	}, [active, pathname]);

	React.useEffect(() => {
		if (!active) return;
		const viewedSections = new Set<string>();
		const pageView = pageViewSequenceRef.current;
		const sections = Array.from(
			document.querySelectorAll<HTMLElement>('[data-analytics-section]'),
		);
		if (!sections.length || !('IntersectionObserver' in window)) return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					const section = entry.target.getAttribute(
						'data-analytics-section',
					) as LandingSection | null;
					if (!section || viewedSections.has(section)) continue;
					viewedSections.add(section);
					trackAnalyticsEvent(
						'landing_section_viewed',
						{
							...getAnalyticsContext(localeRef.current, themeRef.current),
							section,
						},
						{ dedupeKey: `${pageView}:${section}` },
					);
					observer.unobserve(entry.target);
				}
			},
			{ threshold: 0.35 },
		);

		sections.forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	}, [active, pathname]);

	React.useEffect(() => {
		if (!active) return;
		const reached = new Set<number>();
		const pageView = pageViewSequenceRef.current;
		const trackScroll = () => {
			const root = document.documentElement;
			const milestones = getUnreachedScrollMilestones(
				window.scrollY,
				root.scrollHeight,
				window.innerHeight,
				reached,
			);
			for (const milestone of milestones) {
				reached.add(milestone);
				trackAnalyticsEvent(
					'scroll_depth_reached',
					{
						...getAnalyticsContext(localeRef.current, themeRef.current),
						scroll_depth: milestone,
					},
					{ dedupeKey: `${pageView}:${milestone}` },
				);
			}
		};
		window.addEventListener('scroll', trackScroll, { passive: true });
		trackScroll();
		return () => window.removeEventListener('scroll', trackScroll);
	}, [active, pathname]);

	React.useEffect(() => {
		if (!active) return;
		const onClick = (event: MouseEvent) => {
			const target = event.target as Element | null;
			if (target?.closest('[data-analytics-navigation-trigger]')) {
				trackAnalyticsEvent('navigation_opened', {
					...getAnalyticsContext(localeRef.current, themeRef.current),
					navigation: 'mobile',
				});
			}

			const anchor = target?.closest('a');
			if (!anchor) return;
			let url: URL;
			try {
				url = new URL(anchor.href, window.location.origin);
			} catch {
				return;
			}
			const label = getCtaLabel(url);
			const context = getAnalyticsContext(localeRef.current, themeRef.current);
			const outboundLinkType = getOutboundLinkType(url, window.location.origin);
			const project = anchor.getAttribute('data-project');
			if (project) {
				trackAnalyticsEvent('case_study_clicked', {
					...context,
					cta_label: 'case_study',
					project_slug: project,
					interaction:
						url.origin !== window.location.origin
							? 'live_site'
							: url.pathname.startsWith('/images/')
								? 'screenshot'
								: 'context',
				});
				return;
			}
			if (
				url.origin === window.location.origin &&
				url.pathname.startsWith('/industries/')
			) {
				trackAnalyticsEvent('industry_navigation', {
					...context,
					industry_slug: url.pathname.split('/')[2],
				});
				return;
			}

			if (isNavigationCta(anchor, label)) {
				trackAnalyticsEvent('navigation_cta_clicked', {
					...context,
					cta_label: label!,
				});
			}
			if (anchor.closest('[data-analytics-section="hero"]') && label) {
				trackAnalyticsEvent('hero_cta_clicked', {
					...context,
					cta_label: label,
				});
			}
			if (label === 'solution') {
				trackAnalyticsEvent('solution_cta_clicked', {
					...context,
					cta_label: label,
				});
			}
			if (label === 'pricing_guidance') {
				trackAnalyticsEvent('pricing_cta_clicked', {
					...context,
					cta_label: label,
				});
				return;
			}
			if (label === 'email') {
				trackAnalyticsEvent('email_clicked', { ...context, cta_label: label });
				return;
			}
			if (
				label === 'platform_audit' ||
				label === 'book_call' ||
				label === 'schedule_call'
			) {
				trackAnalyticsEvent('book_call_clicked', {
					...context,
					cta_label: label,
				});
				if (pathname === '/pricing' && label !== 'book_call') {
					trackAnalyticsEvent('pricing_cta_clicked', {
						...context,
						cta_label: label,
					});
				}
				return;
			}
			if (label === 'case_studies' || label === 'case_study') {
				trackAnalyticsEvent('case_study_clicked', {
					...context,
					cta_label: label,
				});
				return;
			}
			if (outboundLinkType) {
				trackAnalyticsEvent('outbound_link_clicked', {
					...context,
					link_type: outboundLinkType,
				});
			}
		};

		document.addEventListener('click', onClick);
		return () => document.removeEventListener('click', onClick);
	}, [active, pathname]);

	if (!enabled || !host || !websiteId) return null;

	return (
		<Script
			id='luxa-umami'
			src={`${host}/script.js`}
			data-website-id={websiteId}
			data-auto-pageview='false'
			data-exclude-search='true'
			data-exclude-hash='true'
			data-do-not-track='true'
			strategy='afterInteractive'
			onReady={() => setReady(true)}
		/>
	);
}
