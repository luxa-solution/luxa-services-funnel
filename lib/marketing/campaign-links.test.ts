import { describe, expect, it } from 'vitest';

import { buildCampaignDestination, type ResolvedCampaignLink } from './campaign-links';

const link: ResolvedCampaignLink = {
	destination_path: '/audit',
	campaign_id: 'cmp_abcdef123456',
	link_id: '123456abcdef',
	utm_source: 'linkedin',
	utm_medium: 'organic_social',
	utm_campaign: 'q4-platform-audit',
	utm_content: 'founder-post',
	utm_term: null,
	counted: true,
};

describe('campaign link destinations', () => {
	it('builds the canonical audit URL with exact campaign identifiers', () => {
		const result = buildCampaignDestination(
			'https://www.luxasolution.com',
			link,
			new URLSearchParams(),
		);
		expect(result.origin).toBe('https://www.luxasolution.com');
		expect(result.pathname).toBe('/audit');
		expect(Object.fromEntries(result.searchParams)).toMatchObject({
			utm_source: 'linkedin',
			utm_medium: 'organic_social',
			utm_campaign: 'q4-platform-audit',
			utm_id: 'cmp_abcdef123456',
			utm_content: 'founder-post',
			luxa_link: '123456abcdef',
		});
	});

	it('forwards only allowlisted paid click identifiers', () => {
		const params = new URLSearchParams({ gclid: 'google-click', fbclid: 'meta-click', next: 'https://evil.test' });
		const result = buildCampaignDestination('https://www.luxasolution.com', link, params);
		expect(result.searchParams.get('gclid')).toBe('google-click');
		expect(result.searchParams.get('fbclid')).toBe('meta-click');
		expect(result.searchParams.has('next')).toBe(false);
		expect(result.origin).toBe('https://www.luxasolution.com');
	});
});
