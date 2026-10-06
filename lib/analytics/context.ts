'use client';

import { FUNNEL_VERSION, type RouteName } from './events';
import { readAttribution } from './attribution';
import { sanitizeAnalyticsPath } from './client';

export function getRouteName(path: string): RouteName {
	if (path === '/') return 'home';
	if (path === '/solutions') return 'solutions';
	if (path.startsWith('/solutions/')) return 'solution_detail';
	if (path === '/industries') return 'industries';
	if (path.startsWith('/industries/')) return 'industry_detail';
	if (path === '/case-studies') return 'case_studies';
	if (path.startsWith('/case-studies/')) return 'case_study_detail';
	if (path === '/pricing') return 'pricing';
	if (path === '/audit') return 'audit';
	if (path === '/book-call') return 'book_call';
	if (path === '/about') return 'about';
	return 'other';
}

export function getAnalyticsContext(locale: 'en' | 'ar', theme: 'light' | 'dark') {
	const attribution = readAttribution();
	const width = window.innerWidth;
	const path = sanitizeAnalyticsPath(window.location.pathname);
	return {
		funnel_version: FUNNEL_VERSION,
		path,
		route: getRouteName(path),
		locale,
		direction: locale === 'ar' ? 'rtl' as const : 'ltr' as const,
		theme,
		device_category: width < 768 ? 'mobile' as const : width < 1024 ? 'tablet' as const : 'desktop' as const,
		landing_page: attribution?.landing_page,
		source: attribution?.source,
		medium: attribution?.medium,
		campaign: attribution?.campaign,
		content: attribution?.content,
		term: attribution?.term,
		campaign_id: attribution?.campaign_id,
		link_id: attribution?.link_id,
		first_touch_campaign_id: attribution?.first_touch_campaign_id,
		first_touch_link_id: attribution?.first_touch_link_id,
		last_touch_campaign_id: attribution?.last_touch_campaign_id,
		last_touch_link_id: attribution?.last_touch_link_id,
		referrer: attribution?.referrer,
	};
}
