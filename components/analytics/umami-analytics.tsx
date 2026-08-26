'use client';

import * as React from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';

import { captureAttribution, parseAttribution, type Attribution } from '@/lib/analytics/attribution';
import { isAnalyticsEnabled, trackAnalyticsEvent } from '@/lib/analytics/client';
import { getAnalyticsContext } from '@/lib/analytics/context';
import type { CtaLabel, LandingSection } from '@/lib/analytics/events';
import { useLocale } from '@/lib/locale-context';
import { useTheme } from '@/lib/theme-context';

const scrollMilestones = [25, 50, 75, 100] as const;
const socialHosts = new Set([
	'linkedin.com', 'www.linkedin.com', 'x.com', 'www.x.com', 'twitter.com',
	'www.twitter.com', 'instagram.com', 'www.instagram.com', 'facebook.com', 'www.facebook.com',
]);

function isScheduleLink(url: URL) {
	return /(^|\.)calendly\.com$/i.test(url.hostname);
}

function getCtaLabel(url: URL): CtaLabel | null {
	if (url.protocol === 'mailto:') return 'email';
	if (isScheduleLink(url)) return 'schedule_call';
	if (url.pathname === '/audit') return 'platform_audit';
	if (url.pathname === '/book-call') return 'book_call';
	if (url.pathname === '/pricing') return 'pricing_guidance';
	if (url.pathname === '/case-studies') return 'case_studies';
	if (url.pathname.startsWith('/case-studies/')) return 'case_study';
	if (url.pathname.startsWith('/solutions/')) return 'solution';
	return null;
}

function isNavigationCta(anchor: HTMLAnchorElement, label: CtaLabel | null) {
	return Boolean(anchor.closest('nav') && label && ['platform_audit', 'book_call', 'schedule_call'].includes(label));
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
	const active = enabled && ready;

	React.useEffect(() => {
		const incoming = parseAttribution(new URL(window.location.href), document.referrer);
		if (/^[a-f0-9]{12}$/.test(incoming.link_id ?? '') && /^cmp_[a-f0-9]{12}$/.test(incoming.campaign_id ?? '')) {
			landingAttributionRef.current = incoming;
		}
		captureAttribution();
	}, []);

	React.useEffect(() => {
		if (!active || currentPathRef.current === pathname) return;
		currentPathRef.current = pathname;
		trackAnalyticsEvent('page_view', getAnalyticsContext(locale, resolvedTheme));
	}, [active, locale, pathname, resolvedTheme]);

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
		const viewedSections = new Set<string>();
		const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-analytics-section]'));
		if (!sections.length || !('IntersectionObserver' in window)) return;

		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				const section = entry.target.getAttribute('data-analytics-section') as LandingSection | null;
				if (!section || viewedSections.has(section)) continue;
				viewedSections.add(section);
				trackAnalyticsEvent('landing_section_viewed', {
					...getAnalyticsContext(locale, resolvedTheme),
					section,
				});
				observer.unobserve(entry.target);
			}
		}, { threshold: 0.35 });

		sections.forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	}, [active, locale, pathname, resolvedTheme]);

	React.useEffect(() => {
		if (!active) return;
		const reached = new Set<number>();
		const trackScroll = () => {
			const root = document.documentElement;
			const available = root.scrollHeight - window.innerHeight;
			if (available <= 0) return;
			const depth = Math.min(100, Math.floor((window.scrollY / available) * 100));
			for (const milestone of scrollMilestones) {
				if (depth < milestone || reached.has(milestone)) continue;
				reached.add(milestone);
				trackAnalyticsEvent('scroll_depth_reached', {
					...getAnalyticsContext(locale, resolvedTheme),
					scroll_depth: milestone,
				});
			}
		};
		window.addEventListener('scroll', trackScroll, { passive: true });
		trackScroll();
		return () => window.removeEventListener('scroll', trackScroll);
	}, [active, locale, pathname, resolvedTheme]);

	React.useEffect(() => {
		if (!active) return;
		const onClick = (event: MouseEvent) => {
			const target = event.target as Element | null;
			if (target?.closest('[data-analytics-navigation-trigger]')) {
				trackAnalyticsEvent('navigation_opened', {
					...getAnalyticsContext(locale, resolvedTheme),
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
			const context = getAnalyticsContext(locale, resolvedTheme);
			const isExternal = url.origin !== window.location.origin;

			if (isNavigationCta(anchor, label)) {
				trackAnalyticsEvent('navigation_cta_clicked', { ...context, cta_label: label! });
			}
			if (anchor.closest('[data-analytics-section="hero"]') && label) {
				trackAnalyticsEvent('hero_cta_clicked', { ...context, cta_label: label });
			}
			if (label === 'solution') {
				trackAnalyticsEvent('solution_cta_clicked', { ...context, cta_label: label });
			}
			if (label === 'email') {
				trackAnalyticsEvent('email_clicked', { ...context, cta_label: label });
				return;
			}
			if (label === 'platform_audit' || label === 'book_call' || label === 'schedule_call') {
				trackAnalyticsEvent('book_call_clicked', { ...context, cta_label: label });
				if (pathname === '/pricing' && label !== 'book_call') {
					trackAnalyticsEvent('pricing_cta_clicked', { ...context, cta_label: label });
				}
				return;
			}
			if (label === 'case_studies' || label === 'case_study') {
				trackAnalyticsEvent('case_study_clicked', { ...context, cta_label: label });
				return;
			}
			if (isExternal) {
				trackAnalyticsEvent('outbound_link_clicked', {
					...context,
					link_type: socialHosts.has(url.hostname) ? 'social' : 'partner',
				});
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
