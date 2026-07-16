'use client';

import type { AnalyticsEventMap, AnalyticsEventName } from './events';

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

export function isAnalyticsEnabled() {
	return (
		process.env.NODE_ENV === 'production' &&
		process.env.NEXT_PUBLIC_UMAMI_ENABLED !== 'false'
	);
}

export function sanitizeAnalyticsProperties(properties: Record<string, unknown>) {
	return Object.fromEntries(
		Object.entries(properties).filter(
			([key, value]) =>
				(key === 'step_name' || !forbiddenKey.test(key)) &&
				['string', 'number', 'boolean'].includes(typeof value),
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
		window.umami?.track(event, sanitizeAnalyticsProperties(properties));
		if (key && window.umami) sent.add(key);
		return Boolean(window.umami);
	} catch {
		return false;
	}
}

export function resetAnalyticsDeduplicationForTests() {
	sent.clear();
}
