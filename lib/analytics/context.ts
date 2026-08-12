'use client';

import { FUNNEL_VERSION } from './events';
import { readAttribution } from './attribution';

export function getAnalyticsContext(locale: 'en' | 'ar', theme: 'light' | 'dark') {
	const attribution = readAttribution();
	const width = window.innerWidth;
	return {
		funnel_version: FUNNEL_VERSION,
		pathname: window.location.pathname,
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
