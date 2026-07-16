export type Attribution = {
	landing_page: string;
	referrer?: string;
	source?: string;
	medium?: string;
	campaign?: string;
	content?: string;
	term?: string;
	first_touch_source?: string;
	last_touch_source?: string;
};

export const ATTRIBUTION_KEY = 'luxa_attribution_v1';

function safeReferrer(value: string, currentHost: string) {
	if (!value) return undefined;
	try {
		const url = new URL(value);
		return url.host === currentHost ? undefined : url.origin;
	} catch {
		return undefined;
	}
}

export function parseAttribution(url: URL, referrer = ''): Attribution {
	const params = url.searchParams;
	const source = params.get('utm_source')?.trim() || undefined;
	const externalReferrer = safeReferrer(referrer, url.host);
	const inferredSource = source || (externalReferrer ? new URL(externalReferrer).host : undefined);
	return {
		// Never persist arbitrary query parameters: they can contain PII.
		landing_page: url.pathname,
		referrer: externalReferrer,
		source: inferredSource,
		medium: params.get('utm_medium')?.trim() || (externalReferrer ? 'referral' : undefined),
		campaign: params.get('utm_campaign')?.trim() || undefined,
		content: params.get('utm_content')?.trim() || undefined,
		term: params.get('utm_term')?.trim() || undefined,
		first_touch_source: inferredSource,
		last_touch_source: inferredSource,
	};
}

export function mergeAttribution(previous: Attribution | null, incoming: Attribution): Attribution {
	if (!previous) return incoming;
	const meaningful = Boolean(incoming.source);
	return {
		...previous,
		...(meaningful
			? {
					referrer: incoming.referrer,
					source: incoming.source,
					medium: incoming.medium,
					campaign: incoming.campaign,
					content: incoming.content,
					term: incoming.term,
					last_touch_source: incoming.source,
				}
			: {}),
		landing_page: previous.landing_page,
		first_touch_source: previous.first_touch_source,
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
