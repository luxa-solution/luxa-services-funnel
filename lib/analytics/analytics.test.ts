import { beforeEach, describe, expect, it, vi } from 'vitest';

import { mergeAttribution, parseAttribution } from './attribution';
import {
	isAnalyticsEnabled,
	resetAnalyticsDeduplicationForTests,
	sanitizeAnalyticsPath,
	sanitizeAnalyticsProperties,
	trackAnalyticsEvent,
	trackAnalyticsPageView,
} from './client';
import {
	getCtaLabel,
	getOutboundLinkType,
	getUnreachedScrollMilestones,
} from './engagement';
import {
	budgetRangeValues,
	getStableOptionValue,
	getValidationFieldCategory,
	projectTypeValues,
	timelineValues,
} from './form-properties';
import {
	analyticsEventNames,
	analyticsPropertyAllowlist,
	FUNNEL_VERSION,
} from './events';

const context = {
	funnel_version: FUNNEL_VERSION,
	path: '/audit',
	route: 'audit' as const,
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
		const first = parseAttribution(
			new URL('https://luxa.test/?utm_source=google'),
		);
		const last = parseAttribution(
			new URL('https://luxa.test/audit?utm_source=linkedin'),
		);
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
			new URL(
				'https://luxa.test/audit?utm_id=not-valid&luxa_link=<script>&email=private@example.com',
			),
		);
		expect(parsed.campaign_id).toBeUndefined();
		expect(parsed.link_id).toBeUndefined();
		expect(parsed).not.toHaveProperty('email');
	});

	it('does not retain IP-shaped attribution values', () => {
		const parsed = parseAttribution(
			new URL('https://luxa.test/audit?utm_source=203_0_113_7'),
			'https://203.0.113.7/private',
		);
		expect(parsed.source).toBeUndefined();
		expect(parsed.referrer).toBeUndefined();
	});

	it('does not let direct traffic erase campaign attribution', () => {
		const first = parseAttribution(
			new URL('https://luxa.test/?utm_source=google'),
		);
		expect(
			mergeAttribution(
				first,
				parseAttribution(new URL('https://luxa.test/audit')),
			).source,
		).toBe('google');
	});
});

describe('tracking safety', () => {
	beforeEach(() => {
		resetAnalyticsDeduplicationForTests();
		vi.unstubAllEnvs();
		Reflect.deleteProperty(globalThis, 'window');
	});

	it('keeps every event name within the Umami limit', () => {
		expect(analyticsEventNames.every((event) => event.length <= 50)).toBe(true);
	});

	it('registers every event with an explicit property allowlist', () => {
		expect(Object.keys(analyticsPropertyAllowlist).sort()).toEqual(
			[...analyticsEventNames].sort(),
		);
		expect(analyticsPropertyAllowlist.lead_form_submitted).toEqual(
			expect.arrayContaining([
				'form',
				'industry_segment',
				'project_type',
				'budget_range',
				'timeline',
			]),
		);
	});

	it('keeps invitee details out of booking analytics', () => {
		expect(
			sanitizeAnalyticsProperties('booking_completed', {
				...context,
				email: 'visitor@example.com',
				full_name: 'Visitor',
				payload: { invitee: { uri: 'private' } },
			}),
		).toEqual(context);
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

	it('excludes PII-shaped, unallowlisted, and invalid categorical properties', () => {
		expect(
			sanitizeAnalyticsProperties('lead_form_validation_failed', {
				email: 'private@example.com',
				phone_number: '555-0100',
				ip_address: '203.0.113.7',
				full_name: 'Private Person',
				medical_information: 'private',
				payment_details: 'private',
				locale: 'en',
				step: 1,
				step_name: 'platform',
				field_category: 'email',
				industry_segment: 'hospital',
				project_type: 'someone_name',
			}),
		).toEqual({
			locale: 'en',
			step: 1,
			step_name: 'platform',
			industry_segment: 'hospital',
		});
	});

	it('rejects unsafe campaign values and canonicalizes unsafe paths', () => {
		expect(
			sanitizeAnalyticsProperties('page_view', {
				source: 'private@example.com',
				medium: '08012345678',
				campaign: 'launch_2026',
				path: '/audit?email=private@example.com',
			}),
		).toEqual({ campaign: 'launch_2026' });
		expect(
			sanitizeAnalyticsPath('/case-studies/luxa-growth-sales-workspace'),
		).toBe('/case-studies/luxa-growth-sales-workspace');
		expect(sanitizeAnalyticsPath('/audit?email=private@example.com')).toBe(
			'/other',
		);
		expect(sanitizeAnalyticsPath('/case-studies/08012345678')).toBe('/other');
		expect(
			sanitizeAnalyticsProperties('page_view', {
				source: '203_0_113_7',
				referrer: 'https://203.0.113.7',
			}),
		).toEqual({});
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

	it('sends a native pageview once with only safe default fields', () => {
		vi.stubEnv('NODE_ENV', 'production');
		let pageViewCallback:
			| ((properties: Record<string, unknown>) => Record<string, unknown>)
			| undefined;
		const track = vi.fn((callback: typeof pageViewCallback) => {
			pageViewCallback = callback;
		});
		Object.assign(globalThis, { window: { umami: { track } } });

		expect(trackAnalyticsPageView('/audit', { dedupeKey: 'visit-1' })).toBe(
			true,
		);
		expect(trackAnalyticsPageView('/audit', { dedupeKey: 'visit-1' })).toBe(
			false,
		);
		expect(track).toHaveBeenCalledTimes(1);
		expect(
			pageViewCallback?.({
				website: 'site-id',
				hostname: 'luxa.test',
				language: 'en-US',
				screen: '1440x900',
				title: 'Luxa',
				url: '/audit?email=private@example.com',
				referrer: 'https://search.test/?q=private',
			}),
		).toEqual({
			website: 'site-id',
			hostname: 'luxa.test',
			language: 'en-US',
			screen: '1440x900',
			title: 'Luxa',
			url: '/audit',
		});
	});
});

describe('engagement helpers', () => {
	it('returns only newly reached scroll milestones', () => {
		expect(
			getUnreachedScrollMilestones(750, 2000, 1000, new Set([25])),
		).toEqual([50, 75]);
		expect(getUnreachedScrollMilestones(0, 800, 800, new Set())).toEqual([]);
	});

	it('classifies stable CTA and outbound-link categories', () => {
		expect(getCtaLabel(new URL('https://luxa.test/solutions/custom-lms'))).toBe(
			'solution',
		);
		expect(getCtaLabel(new URL('https://calendly.com/luxa/audit'))).toBe(
			'schedule_call',
		);
		expect(
			getOutboundLinkType(
				new URL('https://linkedin.com/company/luxa'),
				'https://luxa.test',
			),
		).toBe('social');
		expect(
			getOutboundLinkType(
				new URL('https://partner.test/work'),
				'https://luxa.test',
			),
		).toBe('partner');
		expect(
			getOutboundLinkType(
				new URL('https://luxa.test/about'),
				'https://luxa.test',
			),
		).toBeNull();
	});
});

describe('form analytics helpers', () => {
	it('maps localized option positions to stable categorical values', () => {
		const localized = ['one', 'two', 'three', 'four', 'five', 'six'];
		expect(getStableOptionValue('two', localized, projectTypeValues)).toBe(
			'dashboard',
		);
		expect(
			getStableOptionValue('missing', localized, projectTypeValues),
		).toBeUndefined();
		expect(getStableOptionValue('three', localized, budgetRangeValues)).toBe(
			'focused',
		);
		expect(getStableOptionValue('four', localized, timelineValues)).toBe(
			'researching',
		);
	});

	it('maps form steps to field categories without exposing field names', () => {
		expect([0, 1, 2, 3, 4].map(getValidationFieldCategory)).toEqual([
			'contact',
			'platform',
			'free_text',
			'readiness',
			'next_step',
		]);
	});
});

// @ts-expect-error invalid event names must fail TypeScript validation
trackAnalyticsEvent('lead_created_with_email', context);

describe('selected project interactions', () => {
	it('retains project context without personal or arbitrary URL data', () => {
		expect(
			sanitizeAnalyticsProperties('case_study_clicked', {
				...context,
				cta_label: 'case_study',
				project_slug: 'refil',
				interaction: 'live_site',
				email: 'private@example.com',
				destination: 'https://example.com?email=private@example.com',
			}),
		).toEqual({
			...context,
			cta_label: 'case_study',
			project_slug: 'refil',
			interaction: 'live_site',
		});
	});
	it('tracks navigation to the consolidated solutions page', () => {
		expect(getCtaLabel(new URL('https://luxa.test/solutions#custom-lms'))).toBe(
			'solution',
		);
	});
});

it('recognises the hero selected-work anchor', () => {
	expect(getCtaLabel(new URL('https://luxa.test/#selected-work'))).toBe(
		'case_studies',
	);
});

it('restricts work-category analytics to known categories and excludes arbitrary text', () => {
	expect(
		sanitizeAnalyticsProperties('work_category_selected', {
			...context,
			work_category: 'education',
			search: 'private@example.com',
		}),
	).toEqual({ ...context, work_category: 'education' });
	for (const invalid of [
		'Completed',
		'Ongoing',
		'arbitrary_category',
		'private@example.com',
	]) {
		expect(
			sanitizeAnalyticsProperties('work_category_selected', {
				...context,
				work_category: invalid,
			}),
		).toEqual(context);
	}
});
