import {
	buildCampaignDestination,
	CAMPAIGN_CODE_PATTERN,
} from '../../../lib/marketing/campaign-links';
import { resolveMarketingLink } from '../../../lib/supabase/admin';

const CANONICAL_ORIGIN = 'https://www.luxasolution.com';

export const dynamic = 'force-dynamic';

function redirectResponse(destination: URL) {
	return new Response(null, {
		status: 302,
		headers: {
			Location: destination.toString(),
			'Cache-Control': 'private, no-store, max-age=0',
			Pragma: 'no-cache',
			'X-Robots-Tag': 'noindex, nofollow',
		},
	});
}

export async function GET(
	request: Request,
	context: { params: Promise<{ code: string }> },
) {
	const { code } = await context.params;
	if (!CAMPAIGN_CODE_PATTERN.test(code)) {
		return new Response('Tracked link not found.', { status: 404 });
	}

	try {
		const link = await resolveMarketingLink(code);
		if (!link) return new Response('Tracked link not found.', { status: 404 });
		if (!link.counted) console.warn(`[campaign-link:${code}] Redirect counter was unavailable.`);
		return redirectResponse(
			buildCampaignDestination(
				CANONICAL_ORIGIN,
				link,
				new URL(request.url).searchParams,
			),
		);
	} catch (error) {
		console.error(
			`[campaign-link:${code}] Resolution failed; preserving the audit path.`,
			error instanceof Error ? error.name : 'unknown_error',
		);
		return redirectResponse(new URL('/audit', CANONICAL_ORIGIN));
	}
}
