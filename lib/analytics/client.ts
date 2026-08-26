'use client';

import {
	analyticsPropertyAllowlist,
	type AnalyticsEventMap,
	type AnalyticsEventName,
} from './events';

declare global {
	interface Window {
		umami?: {
			track: {
				(event: string, data?: Record<string, string | number | boolean>): void;
				(callback: (properties: Record<string, unknown>) => Record<string, unknown>): void;
			};
		};
	}
}

const sent = new Set<string>();
const forbiddenKey = /(^|_)(name|email|phone|company|website|message|medical|payment|answer|token|session|cookie|problem|context)(_|$)/i;
const safeIdentifier = /^[a-z0-9][a-z0-9_-]{0,79}$/;
const safePath = /^\/(?:[a-z0-9-]+\/){0,4}[a-z0-9-]*$/;
const safeReferrer = /^https?:\/\/[a-z0-9.-]+(?::\d{1,5})?$/;
const safeCampaignId = /^cmp_[a-f0-9]{12}$/;
const safeLinkId = /^[a-f0-9]{12}$/;

export function isAnalyticsEnabled() {
	return (
		process.env.NODE_ENV === 'production' &&
		process.env.NEXT_PUBLIC_UMAMI_ENABLED !== 'false'
	);
}

function isSafeAnalyticsValue(key: string, value: unknown) {
	if (typeof value === 'boolean') return true;
	if (typeof value === 'number') {
		return Number.isFinite(value) &&
			((key === 'step' && Number.isInteger(value) && value >= 1 && value <= 5) ||
				(key === 'scroll_depth' && [25, 50, 75, 100].includes(value)));
	}
	if (typeof value !== 'string' || value.length > 100 || /[\r\n\0]/.test(value)) return false;
	if (key === 'path' || key === 'landing_page') return safePath.test(value);
	if (key === 'referrer') return safeReferrer.test(value);
	if (key === 'funnel_version') return /^\d{4}-\d{2}$/.test(value);
	if (key === 'campaign_id' || key.endsWith('_campaign_id')) return safeCampaignId.test(value);
	if (key === 'link_id' || key.endsWith('_link_id')) return safeLinkId.test(value);
	return safeIdentifier.test(value);
}

/**
 * Keep Umami payloads on a per-event allowlist. This is deliberately stricter
 * than TypeScript: analytics calls can be reached from untyped browser code.
 */
export function sanitizeAnalyticsProperties<E extends AnalyticsEventName>(
	event: E,
	properties: Record<string, unknown>,
) {
	const allowed = analyticsPropertyAllowlist[event];
	return Object.fromEntries(
		Object.entries(properties).filter(
			([key, value]) =>
				allowed.includes(key) &&
				!forbiddenKey.test(key) &&
				isSafeAnalyticsValue(key, value),
		),
	) as Record<string, string | number | boolean>;
}

export function trackAnalyticsEvent<E extends AnalyticsEventName>(
	event: E,
	properties: AnalyticsEventMap[E],
	options: { dedupeKey?: string } = {},
) {
	if (typeof window === 'undefined' || !isAnalyticsEnabled()) return false;
	const key = options.dedupeKey ? `${event}:${options.dedupeKey}` : undefined;
	if (key && sent.has(key)) return false;
	try {
		window.umami?.track(event, sanitizeAnalyticsProperties(event, properties));
		if (key && window.umami) sent.add(key);
		return Boolean(window.umami);
	} catch {
		return false;
	}
}

export function resetAnalyticsDeduplicationForTests() {
	sent.clear();
}
