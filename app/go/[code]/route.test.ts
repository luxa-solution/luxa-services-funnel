import { beforeEach, describe, expect, it, vi } from 'vitest';

const { resolveMarketingLink } = vi.hoisted(() => ({
	resolveMarketingLink: vi.fn(),
}));

vi.mock('../../../lib/supabase/admin', () => ({ resolveMarketingLink }));

import { GET } from './route';

const context = (code: string) =>
	({ params: Promise.resolve({ code }) });

describe('campaign redirect route', () => {
	beforeEach(() => resolveMarketingLink.mockReset());

	it('returns 404 without querying storage for malformed codes', async () => {
		const response = await GET(new Request('https://www.luxasolution.com/go/nope'), context('nope'));
		expect(response.status).toBe(404);
		expect(resolveMarketingLink).not.toHaveBeenCalled();
	});

	it('redirects resolved links without caching', async () => {
		resolveMarketingLink.mockResolvedValue({
			destination_path: '/audit',
			campaign_id: 'cmp_abcdef123456',
			link_id: '123456abcdef',
			utm_source: 'email',
			utm_medium: 'email',
			utm_campaign: 'audit-launch',
			utm_content: null,
			utm_term: null,
			counted: true,
		});
		const response = await GET(
			new Request('https://www.luxasolution.com/go/123456abcdef?gclid=paid-click'),
			context('123456abcdef'),
		);
		expect(response.status).toBe(302);
		expect(response.headers.get('cache-control')).toContain('no-store');
		const destination = new URL(response.headers.get('location') ?? '');
		expect(destination.pathname).toBe('/audit');
		expect(destination.searchParams.get('luxa_link')).toBe('123456abcdef');
		expect(destination.searchParams.get('gclid')).toBe('paid-click');
	});

	it('fails open to the untagged audit when storage is unavailable', async () => {
		const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
		resolveMarketingLink.mockImplementationOnce(() => {
			throw new Error('offline');
		});
		const response = await GET(
			new Request('https://www.luxasolution.com/go/123456abcdef'),
			context('123456abcdef'),
		);
		expect(response.status).toBe(302);
		expect(response.headers.get('location')).toBe('https://www.luxasolution.com/audit');
		expect(consoleError).toHaveBeenCalledOnce();
		consoleError.mockRestore();
	});
});
