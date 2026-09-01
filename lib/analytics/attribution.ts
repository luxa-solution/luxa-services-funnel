export type Attribution = {
	landing_page: string;
	referrer?: string;
	source?: string;
	medium?: string;
	campaign?: string;
	content?: string;
	term?: string;
	campaign_id?: string;
	link_id?: string;
	first_touch_source?: string;
	first_touch_medium?: string;
	first_touch_campaign?: string;
	first_touch_content?: string;
	first_touch_term?: string;
	first_touch_campaign_id?: string;
	first_touch_link_id?: string;
	last_touch_source?: string;
	last_touch_medium?: string;
	last_touch_campaign?: string;
	last_touch_content?: string;
	last_touch_term?: string;
	last_touch_campaign_id?: string;
	last_touch_link_id?: string;
};

export const ATTRIBUTION_KEY = 'luxa_attribution_v1';

function safeReferrer(value: string, currentHost: string) {
	if (!value) return undefined;
	try {
		const url = new URL(value);
		const isIpAddress = /^(?:\d{1,3}\.){3}\d{1,3}$/.test(url.hostname) || url.hostname.includes(':');
		return url.host === currentHost || isIpAddress ? undefined : url.origin;
	} catch {
		return undefined;
	}
}

function trackingValue(value: string | null, pattern: RegExp) {
	const normalized = value?.trim();
	return normalized && pattern.test(normalized) ? normalized : undefined;
}

function campaignValue(value: string | null) {
	const normalized = value?.trim().toLowerCase();
	// UTM labels are controlled campaign identifiers, not a place for free text.
	return normalized &&
		/^[a-z0-9][a-z0-9_-]{0,79}$/.test(normalized) &&
		!/(?:\+?\d[\s().-]*){7,}/.test(normalized) &&
		!/^(?:\d{1,3}[._-]){3}\d{1,3}$/.test(normalized)
		? normalized
		: undefined;
}

export function parseAttribution(url: URL, referrer = ''): Attribution {
	const params = url.searchParams;
	const externalReferrer = safeReferrer(referrer, url.host);
	const source = campaignValue(params.get('utm_source'));
	const medium = campaignValue(params.get('utm_medium')) || (externalReferrer ? 'referral' : undefined);
	const campaign = campaignValue(params.get('utm_campaign'));
	const content = campaignValue(params.get('utm_content'));
	const term = campaignValue(params.get('utm_term'));
	const campaignId = trackingValue(params.get('utm_id'), /^cmp_[a-f0-9]{12}$/);
	const linkId = trackingValue(params.get('luxa_link'), /^[a-f0-9]{12}$/);
	const inferredSource = source || (externalReferrer ? new URL(externalReferrer).host.replaceAll('.', '_') : undefined);
	return {
		// Never persist arbitrary query parameters: they can contain PII.
		landing_page: url.pathname,
		referrer: externalReferrer,
		source: inferredSource,
		medium,
		campaign,
		content,
		term,
		campaign_id: campaignId,
		link_id: linkId,
		first_touch_source: inferredSource,
		first_touch_medium: medium,
		first_touch_campaign: campaign,
		first_touch_content: content,
		first_touch_term: term,
		first_touch_campaign_id: campaignId,
		first_touch_link_id: linkId,
		last_touch_source: inferredSource,
		last_touch_medium: medium,
		last_touch_campaign: campaign,
		last_touch_content: content,
		last_touch_term: term,
		last_touch_campaign_id: campaignId,
		last_touch_link_id: linkId,
	};
}

export function mergeAttribution(previous: Attribution | null, incoming: Attribution): Attribution {
	if (!previous) return incoming;
	const meaningful = Boolean(incoming.source || incoming.campaign_id || incoming.link_id);
	const hasFirstTouch = Boolean(
		previous.first_touch_source || previous.first_touch_campaign_id || previous.first_touch_link_id,
	);
	const firstTouch =
		meaningful && !hasFirstTouch
			? {
					first_touch_source: incoming.source,
					first_touch_medium: incoming.medium,
					first_touch_campaign: incoming.campaign,
					first_touch_content: incoming.content,
					first_touch_term: incoming.term,
					first_touch_campaign_id: incoming.campaign_id,
					first_touch_link_id: incoming.link_id,
				}
			: {};
	return {
		...previous,
		...firstTouch,
		...(meaningful
			? {
					referrer: incoming.referrer,
					source: incoming.source,
					medium: incoming.medium,
					campaign: incoming.campaign,
					content: incoming.content,
					term: incoming.term,
					campaign_id: incoming.campaign_id,
					link_id: incoming.link_id,
					last_touch_source: incoming.source,
					last_touch_medium: incoming.medium,
					last_touch_campaign: incoming.campaign,
					last_touch_content: incoming.content,
					last_touch_term: incoming.term,
					last_touch_campaign_id: incoming.campaign_id,
					last_touch_link_id: incoming.link_id,
				}
			: {}),
		landing_page: previous.landing_page,
		first_touch_source:
			previous.first_touch_source ?? (hasFirstTouch ? previous.source : incoming.first_touch_source),
	};
}

export function readAttribution(): Attribution | null {
	if (typeof window === 'undefined') return null;
	try {
		return JSON.parse(window.localStorage.getItem(ATTRIBUTION_KEY) ?? 'null') as Attribution | null;
	} catch {
		return null;
	}
}

export function captureAttribution(): Attribution | null {
	if (typeof window === 'undefined') return null;
	try {
		const merged = mergeAttribution(
			readAttribution(),
			parseAttribution(new URL(window.location.href), document.referrer),
		);
		window.localStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(merged));
		return merged;
	} catch {
		return null;
	}
}
