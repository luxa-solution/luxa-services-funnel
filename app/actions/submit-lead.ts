'use server';

import { createHmac } from 'node:crypto';
import { headers } from 'next/headers';

import type {
	LeadSubmissionInput,
	LeadSubmissionResult,
} from '@/lib/leads/types';
import { validateLeadSubmission } from '@/lib/leads/validation';
import {
	countRecentLeadSubmissions,
	getSupabaseServiceKey,
	insertLeadSubmission,
	SupabaseConfigurationError,
	SupabaseRequestError,
} from '@/lib/supabase/admin';

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

function clientIp(requestHeaders: Headers) {
	return (
		requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim() ||
		requestHeaders.get('x-real-ip')?.trim() ||
		null
	);
}

export async function submitLead(
	input: LeadSubmissionInput,
): Promise<LeadSubmissionResult> {
	const validation = validateLeadSubmission(input);
	if (!validation.success) return { success: false, code: 'invalid' };

	// Silently accept bot-filled honeypots without writing them to the CRM.
	if (validation.honeypot) {
		return { success: true, submissionId: validation.data.idempotency_key };
	}

	try {
		const ip = clientIp(await headers());
		const sourceHash = ip
			? createHmac('sha256', getSupabaseServiceKey()).update(ip).digest('hex')
			: null;

		if (sourceHash) {
			const since = new Date(Date.now() - RATE_LIMIT_WINDOW_MS);
			const recent = await countRecentLeadSubmissions(sourceHash, since);
			if (recent >= RATE_LIMIT_MAX) {
				return { success: false, code: 'rate_limited' };
			}
		}

		const submissionId = await insertLeadSubmission({
			...validation.data,
			source_hash: sourceHash,
		});
		return { success: true, submissionId };
	} catch (error) {
		const requestId = crypto.randomUUID();
		if (error instanceof SupabaseConfigurationError) {
			console.error(`[lead:${requestId}] Supabase is not configured.`);
			return { success: false, code: 'configuration' };
		}
		if (error instanceof SupabaseRequestError) {
			console.error(
				`[lead:${requestId}] Supabase request failed with status ${error.status}.`,
			);
			return { success: false, code: 'unavailable' };
		}
		console.error(`[lead:${requestId}] Lead persistence failed.`);
		return { success: false, code: 'unavailable' };
	}
}
