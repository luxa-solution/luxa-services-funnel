import 'server-only';

import type { ValidatedLeadSubmission } from '@/lib/leads/types';
import { recentLeadSubmissionsQuery } from '@/lib/supabase/lead-queries';
import type { ResolvedCampaignLink } from '@/lib/marketing/campaign-links';
import { supabaseRequestHeaders } from '@/lib/supabase/request-headers';
import type { Registration } from '@/lib/webinar';

export class SupabaseConfigurationError extends Error {}
export class SupabaseRequestError extends Error {
	constructor(public readonly status: number) {
		super(`Supabase request failed with status ${status}`);
	}
}

function config() {
	const url = process.env.NEXT_PUBLIC_SUPABASE_URL
		?.replace(/\/$/, '')
		.replace(/\/rest\/v1$/i, '');
	const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
	if (!url || !serviceRoleKey) throw new SupabaseConfigurationError();
	return { url, serviceRoleKey };
}

export function getSupabaseServiceKey() {
	return config().serviceRoleKey;
}

export async function registerWebinar(registration: Registration, sourceHash: string) {
	const { url, serviceRoleKey } = config();
	const company = registration.companyName || registration.companyRole;
	const rpc = company ? 'register_webinar_with_company' : 'register_webinar';
	const response = await fetch(`${url}/rest/v1/rpc/${rpc}`, {
		method: 'POST',
		headers: supabaseRequestHeaders(serviceRoleKey),
		body: JSON.stringify({
			p_source: registration.source,
			p_name: registration.name,
			p_email: registration.email,
			p_locale: registration.locale,
			p_consent_text: registration.marketingConsent ? registration.marketingConsentText : null,
			p_source_hash: sourceHash,
			...(company ? {
				p_company_name: registration.companyName || null,
				p_company_role: registration.companyRole || null,
			} : {}),
		}),
		cache: 'no-store',
		signal: AbortSignal.timeout(10000),
	});
	if (!response.ok) throw new SupabaseRequestError(response.status);
	const result: unknown = await response.json();
	if (result !== 'saved' && result !== 'rate_limited') throw new SupabaseRequestError(502);
	return result;
}

export async function countRecentLeadSubmissions(sourceHash: string, since: Date) {
	const { url, serviceRoleKey } = config();
	const query = recentLeadSubmissionsQuery(sourceHash, since);
	const response = await fetch(`${url}/rest/v1/lead_submissions?${query}`, {
		headers: supabaseRequestHeaders(serviceRoleKey),
		cache: 'no-store',
		signal: AbortSignal.timeout(8000),
	});
	if (!response.ok) throw new SupabaseRequestError(response.status);
	const rows = (await response.json()) as Array<{ id: string }>;
	return rows.length;
}

export async function insertLeadSubmission(
	lead: ValidatedLeadSubmission & { source_hash: string | null },
) {
	const { url, serviceRoleKey } = config();
	const query = new URLSearchParams({ on_conflict: 'idempotency_key' });
	const response = await fetch(`${url}/rest/v1/lead_submissions?${query}`, {
		method: 'POST',
		headers: supabaseRequestHeaders(
			serviceRoleKey,
			'resolution=ignore-duplicates,return=representation',
		),
		body: JSON.stringify(lead),
		cache: 'no-store',
		signal: AbortSignal.timeout(10000),
	});
	if (!response.ok) throw new SupabaseRequestError(response.status);
	const rows = (await response.json()) as Array<{ id: string }>;
	if (rows[0]?.id) return rows[0].id;

	const lookup = new URLSearchParams({
		select: 'id',
		idempotency_key: `eq.${lead.idempotency_key}`,
		limit: '1',
	});
	const lookupResponse = await fetch(`${url}/rest/v1/lead_submissions?${lookup}`, {
		headers: supabaseRequestHeaders(serviceRoleKey),
		cache: 'no-store',
		signal: AbortSignal.timeout(8000),
	});
	if (!lookupResponse.ok) throw new SupabaseRequestError(lookupResponse.status);
	const existing = (await lookupResponse.json()) as Array<{ id: string }>;
	if (!existing[0]?.id) throw new SupabaseRequestError(500);
	return existing[0].id;
}

export async function resolveMarketingLink(code: string) {
	const { url, serviceRoleKey } = config();
	const response = await fetch(`${url}/rest/v1/rpc/resolve_marketing_link_and_increment`, {
		method: 'POST',
		headers: supabaseRequestHeaders(serviceRoleKey),
		body: JSON.stringify({ code }),
		cache: 'no-store',
		signal: AbortSignal.timeout(5000),
	});
	if (!response.ok) throw new SupabaseRequestError(response.status);
	const rows = (await response.json()) as ResolvedCampaignLink[];
	return rows[0] ?? null;
}
