'use client';

import {
	analyticsPropertyAllowlist,
	FUNNEL_VERSION,
	type BudgetRange,
	type CtaLabel,
	type AnalyticsEventMap,
	type AnalyticsEventName,
	type FormFieldCategory,
	type LandingSection,
	type ProjectType,
	type RouteName,
	type Timeline,
} from './events';
import { isPublicIcpCategory } from '../../data/icp-categories';

declare global {
	interface Window {
		umami?: {
			track: {
				(): void;
				(event: string, data?: Record<string, string | number | boolean>): void;
				(
					callback: (
						properties: Record<string, unknown>,
					) => Record<string, unknown>,
				): void;
			};
		};
	}
}

const sent = new Set<string>();
const forbiddenKey =
	/(^|_)(name|email|phone|address|company|website|message|medical|payment|answer|token|session|cookie|problem|context|ip|user_agent)(_|$)/i;
const safeIdentifier = /^[a-z0-9][a-z0-9_-]{0,79}$/;
const safePath = /^\/(?:[a-z0-9-]+\/){0,4}[a-z0-9-]*$/;
const safeReferrer = /^https?:\/\/[a-z0-9.-]+(?::\d{1,5})?$/;
const safeCampaignId = /^cmp_[a-f0-9]{12}$/;
const safeLinkId = /^[a-f0-9]{12}$/;
const piiShapedValue = /@|(?:\+?\d[\s().-]*){7,}/;
const ipShapedValue = /^(?:\d{1,3}[._-]){3}\d{1,3}$/;

function valueSet<T extends string>(values: readonly T[]) {
	return new Set<string>(values);
}

const categoricalValues: Record<string, ReadonlySet<string>> = {
	work_category: valueSet([
		'featured',
		'education',
		'logistics',
		'internal_systems',
		'saas',
		'web_platforms',
	]),
	route: valueSet<RouteName>([
		'home',
		'solutions',
		'solution_detail',
		'industries',
		'industry_detail',
		'case_studies',
		'case_study_detail',
		'pricing',
		'audit',
		'book_call',
		'about',
		'other',
	]),
	locale: valueSet(['en', 'ar']),
	direction: valueSet(['ltr', 'rtl']),
	theme: valueSet(['light', 'dark']),
	device_category: valueSet(['mobile', 'tablet', 'desktop']),
	section: valueSet<LandingSection>([
		'hero',
		'selected_work',
		'investment',
		'ideal_fit',
		'platform_audit',
	]),
	navigation: valueSet(['mobile']),
	cta_label: valueSet<CtaLabel>([
		'platform_audit',
		'quick_start',
		'schedule_call',
		'book_call',
		'case_studies',
		'pricing_guidance',
		'solution',
		'case_study',
		'email',
	]),
	link_type: valueSet(['social', 'partner']),
	form: valueSet(['platform_audit', 'quick_start', 'quote_request']),
	step_name: valueSet([
		'quick_start',
		'contact',
		'platform',
		'problems',
		'readiness',
		'next_step',
	]),
	project_type: valueSet<ProjectType>([
		'lms',
		'dashboard',
		'internal_tool',
		'saas_portal',
		'rebuild',
		'not_sure',
	]),
	budget_range: valueSet<BudgetRange>([
		'audit_first',
		'starter',
		'focused',
		'expanded',
	]),
	timeline: valueSet<Timeline>([
		'immediate',
		'this_quarter',
		'next_quarter',
		'researching',
	]),
	field_category: valueSet<FormFieldCategory>([
		'contact',
		'platform',
		'free_text',
		'readiness',
		'next_step',
	]),
	reason: valueSet(['required', 'email']),
	from: valueSet(['en', 'ar', 'system', 'light', 'dark']),
	to: valueSet(['en', 'ar', 'system', 'light', 'dark']),
};

export function isAnalyticsEnabled() {
	return (
		process.env.NODE_ENV === 'production' &&
		process.env.NEXT_PUBLIC_UMAMI_ENABLED !== 'false'
	);
}

function isSafeAnalyticsValue(key: string, value: unknown) {
	if (typeof value === 'boolean') return true;
	if (typeof value === 'number') {
		return (
			Number.isFinite(value) &&
			((key === 'step' &&
				Number.isInteger(value) &&
				value >= 1 &&
				value <= 5) ||
				(key === 'scroll_depth' && [25, 50, 75, 100].includes(value)))
		);
	}
	if (typeof value !== 'string' || value.length > 100 || /[\r\n\0]/.test(value))
		return false;
	if (key === 'path' || key === 'landing_page') {
		return safePath.test(value) && !piiShapedValue.test(value);
	}
	if (key === 'referrer') {
		if (!safeReferrer.test(value)) return false;
		return !ipShapedValue.test(new URL(value).hostname);
	}
	if (key === 'funnel_version') return value === FUNNEL_VERSION;
	if (key === 'campaign_id' || key.endsWith('_campaign_id'))
		return safeCampaignId.test(value);
	if (key === 'link_id' || key.endsWith('_link_id'))
		return safeLinkId.test(value);
	if (key === 'industry_segment') return isPublicIcpCategory(value);
	if (categoricalValues[key]) return categoricalValues[key].has(value);
	return (
		safeIdentifier.test(value) &&
		!piiShapedValue.test(value) &&
		!ipShapedValue.test(value)
	);
}

export function sanitizeAnalyticsPath(path: string) {
	return safePath.test(path) && !piiShapedValue.test(path) ? path : '/other';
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
				(key === 'step_name' || !forbiddenKey.test(key)) &&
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

/** Send one native Umami pageview without search, hash, referrer, or event data. */
export function trackAnalyticsPageView(
	path: string,
	options: { dedupeKey?: string } = {},
) {
	if (typeof window === 'undefined' || !isAnalyticsEnabled()) return false;
	const key = options.dedupeKey
		? `native_page_view:${options.dedupeKey}`
		: undefined;
	if (key && sent.has(key)) return false;
	try {
		if (!window.umami) return false;
		window.umami.track((properties) => ({
			website: properties.website,
			hostname: properties.hostname,
			language: properties.language,
			screen: properties.screen,
			title: properties.title,
			url: sanitizeAnalyticsPath(path),
		}));
		if (key) sent.add(key);
		return true;
	} catch {
		return false;
	}
}

export function resetAnalyticsDeduplicationForTests() {
	sent.clear();
}
