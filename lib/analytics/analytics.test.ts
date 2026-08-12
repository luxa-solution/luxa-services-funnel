import { beforeEach, describe, expect, it, vi } from 'vitest';

import { mergeAttribution, parseAttribution } from './attribution';
import {
	isAnalyticsEnabled,
	resetAnalyticsDeduplicationForTests,
	sanitizeAnalyticsProperties,
	trackAnalyticsEvent,
} from './client';
import { analyticsEventNames, FUNNEL_VERSION } from './events';

const context = {
	funnel_version: FUNNEL_VERSION,
	pathname: '/audit',
	locale: 'en' as const,
	direction: 'ltr' as const,
	theme: 'dark' as const,
	device_category: 'mobile' as const,
};

describe('attribution', () => {
	it('parses campaign values without retaining arbitrary landing-page query values', () => {
		const result = parseAttribution(
			new URL(
				'https://luxa.test/audit?utm_source=linkedin&utm_medium=paid&utm_campaign=q3&utm_content=ad&utm_term=lms&email=private@example.com',
			),
			'https://google.com/search?q=private',
		);
		expect(result).toMatchObject({
			landing_page: '/audit',
			referrer: 'https://google.com',
			source: 'linkedin',
			medium: 'paid',
			campaign: 'q3',
			content: 'ad',
			term: 'lms',
			first_touch_source: 'linkedin',
		});
	});

	it('preserves first touch and updates meaningful last touch', () => {
		const first = parseAttribution(new URL('https://luxa.test/?utm_source=google'));
		const last = parseAttribution(new URL('https://luxa.test/audit?utm_source=linkedin'));
		expect(mergeAttribution(first, last)).toMatchObject({
			landing_page: '/',
			first_touch_source: 'google',
			last_touch_source: 'linkedin',
		});
	});

	it('preserves complete first and last campaign-link touches', () => {
		const first = parseAttribution(
			new URL(
				'https://luxa.test/audit?utm_source=linkedin&utm_medium=organic_social&utm_campaign=launch&utm_id=cmp_abcdef123456&luxa_link=123456abcdef',
			),
		);
		const last = parseAttribution(
			new URL(
				'https://luxa.test/audit?utm_source=newsletter&utm_medium=email&utm_campaign=follow-up&utm_id=cmp_abcdef123456&luxa_link=abcdef123456',
			),
		);
		expect(mergeAttribution(first, last)).toMatchObject({
			first_touch_source: 'linkedin',
			first_touch_link_id: '123456abcdef',
			last_touch_source: 'newsletter',
			last_touch_link_id: 'abcdef123456',
			link_id: 'abcdef123456',
		});
	});

	it('ignores malformed tracking identifiers and arbitrary query values', () => {
		const parsed = parseAttribution(
			new URL('https://luxa.test/audit?utm_id=not-valid&luxa_link=<script>&email=private@example.com'),
		);
		expect(parsed.campaign_id).toBeUndefined();
		expect(parsed.link_id).toBeUndefined();
		expect(parsed).not.toHaveProperty('email');
	});

	it('does not let direct traffic erase campaign attribution', () => {
		const first = parseAttribution(new URL('https://luxa.test/?utm_source=google'));
		expect(
			mergeAttribution(first, parseAttribution(new URL('https://luxa.test/audit')))
				.source,
		).toBe('google');
	});
});

describe('tracking safety', () => {
	beforeEach(() => {
		resetAnalyticsDeduplicationForTests();
		vi.unstubAllEnvs();
	});

	it('keeps every event name within the Umami limit', () => {
		expect(analyticsEventNames.every((event) => event.length <= 50)).toBe(true);
	});

	it('is disabled outside production', () => {
		vi.stubEnv('NODE_ENV', 'test');
		expect(
			trackAnalyticsEvent('lead_form_started', {
				...context,
				form: 'platform_audit',
			}),
		).toBe(false);
	});

	it('honors the production kill switch', () => {
		vi.stubEnv('NODE_ENV', 'production');
		vi.stubEnv('NEXT_PUBLIC_UMAMI_ENABLED', 'false');
		expect(isAnalyticsEnabled()).toBe(false);
	});

	it('excludes PII-shaped properties', () => {
		expect(
			sanitizeAnalyticsProperties({
				email: 'private@example.com',
				phone_number: '555-0100',
				medical_information: 'private',
				payment_details: 'private',
				locale: 'en',
				step: 1,
				step_name: 'platform',
			}),
		).toEqual({ locale: 'en', step: 1, step_name: 'platform' });
	});

	it('deduplicates events with the same explicit key', () => {
		vi.stubEnv('NODE_ENV', 'production');
		const track = vi.fn();
		Object.assign(globalThis, { window: { umami: { track } } });
		const props = { ...context, form: 'platform_audit' as const };
		expect(
			trackAnalyticsEvent('lead_form_started', props, { dedupeKey: 'audit' }),
		).toBe(true);
		expect(
			trackAnalyticsEvent('lead_form_started', props, { dedupeKey: 'audit' }),
		).toBe(false);
		expect(track).toHaveBeenCalledTimes(1);
	});
});

// @ts-expect-error invalid event names must fail TypeScript validation
trackAnalyticsEvent('lead_created_with_email', context);
