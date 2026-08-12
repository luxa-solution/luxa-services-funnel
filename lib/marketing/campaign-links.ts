export const CAMPAIGN_CODE_PATTERN = /^[a-f0-9]{12}$/;

export const paidClickParameters = [
	'gclid',
	'gbraid',
	'wbraid',
	'dclid',
	'msclkid',
	'fbclid',
	'ttclid',
] as const;

export type ResolvedCampaignLink = {
	destination_path: '/audit';
	campaign_id: string;
	link_id: string;
	utm_source: string;
	utm_medium: string;
	utm_campaign: string;
	utm_content: string | null;
	utm_term: string | null;
	counted: boolean;
};

export function buildCampaignDestination(
	origin: string,
	link: ResolvedCampaignLink,
	incomingSearchParams: URLSearchParams,
) {
	// The database constraint and this explicit guard prevent open redirects.
	const destination = new URL(link.destination_path === '/audit' ? '/audit' : '/audit', origin);
	destination.searchParams.set('utm_source', link.utm_source);
	destination.searchParams.set('utm_medium', link.utm_medium);
	destination.searchParams.set('utm_campaign', link.utm_campaign);
	destination.searchParams.set('utm_id', link.campaign_id);
	destination.searchParams.set('luxa_link', link.link_id);
	if (link.utm_content) destination.searchParams.set('utm_content', link.utm_content);
	if (link.utm_term) destination.searchParams.set('utm_term', link.utm_term);

	for (const key of paidClickParameters) {
		const value = incomingSearchParams.get(key)?.trim();
		if (value && value.length <= 512) destination.searchParams.set(key, value);
	}

	return destination;
}
