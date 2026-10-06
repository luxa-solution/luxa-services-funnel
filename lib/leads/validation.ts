import type { LeadSubmissionInput, ValidatedLeadSubmission } from './types';
import { isPublicIcpCategory } from '../../data/icp-categories';

const UUID_PATTERN =
	/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown, maximum: number) {
	if (typeof value !== 'string') return null;
	const normalized = value.replace(/\0/g, '').trim();
	if (!normalized || normalized.length > maximum) return null;
	return normalized;
}

function optionalText(value: unknown, maximum: number) {
	if (
		value === undefined ||
		value === null ||
		(typeof value === 'string' && !value.trim())
	)
		return null;
	return text(value, maximum) ?? undefined;
}

function website(value: unknown) {
	const normalized = optionalText(value, 500);
	if (!normalized) return normalized;
	try {
		const url = new URL(normalized);
		return url.protocol === 'http:' || url.protocol === 'https:'
			? url.toString()
			: undefined;
	} catch {
		return undefined;
	}
}

function attribution(input: LeadSubmissionInput['attribution']) {
	if (!input || typeof input !== 'object') return {};
	const limits = {
		landing_page: 300,
		referrer: 300,
		source: 100,
		medium: 100,
		campaign: 160,
		content: 160,
		term: 160,
		campaign_id: 100,
		link_id: 100,
		first_touch_source: 100,
		first_touch_medium: 100,
		first_touch_campaign: 160,
		first_touch_content: 160,
		first_touch_term: 160,
		first_touch_campaign_id: 100,
		first_touch_link_id: 100,
		last_touch_source: 100,
		last_touch_medium: 100,
		last_touch_campaign: 160,
		last_touch_content: 160,
		last_touch_term: 160,
		last_touch_campaign_id: 100,
		last_touch_link_id: 100,
	} as const;

	return Object.fromEntries(
		Object.entries(limits).flatMap(([key, maximum]) => {
			const value = optionalText(input[key as keyof typeof limits], maximum);
			return value ? [[key, value]] : [];
		}),
	);
}

export function validateLeadSubmission(
	input: LeadSubmissionInput,
):
	| { success: true; data: ValidatedLeadSubmission; honeypot: boolean }
	| { success: false } {
	if (!input || typeof input !== 'object') return { success: false };
	if (!UUID_PATTERN.test(input.idempotencyKey)) return { success: false };
	if (input.formType !== 'quick_start' && input.formType !== 'platform_audit') {
		return { success: false };
	}
	if (input.locale !== 'en' && input.locale !== 'ar') return { success: false };

	const fullName = text(input.fullName, 120);
	const email = text(input.email, 254)?.toLowerCase();
	const company = optionalText(input.company, 160);
	const pathname = text(input.pathname, 300);
	const projectType = text(input.projectType, 160);
	if (
		company === undefined ||
		!fullName ||
		!email ||
		!EMAIL_PATTERN.test(email) ||
		!pathname?.startsWith('/') ||
		!projectType
	) {
		return { success: false };
	}

	const base = {
		idempotency_key: input.idempotencyKey,
		form_type: input.formType,
		locale: input.locale,
		pathname,
		full_name: fullName,
		email,
		company,
		project_type: projectType,
		attribution: attribution(input.attribution),
	};

	if (input.formType === 'quick_start') {
		if (input.intent !== undefined && input.intent !== 'quote_request')
			return { success: false };
		const projectNote = optionalText(input.projectNote, 1000);
		if (projectNote === undefined) return { success: false };
		if (
			input.intent === 'quote_request' &&
			!isPublicIcpCategory(input.icp_category)
		)
			return { success: false };
		// Accept older enquiries without a segment, but never accept internal CRM values.
		if (
			input.icp_category !== undefined &&
			!isPublicIcpCategory(input.icp_category)
		) {
			return { success: false };
		}
		return {
			success: true,
			honeypot: Boolean(input.honeypot?.trim()),
			data: {
				...base,
				website: null,
				industry: input.icp_category ?? null,
				icp_category: input.icp_category ?? null,
				system_status: null,
				problems: projectNote,
				improve_first: null,
				budget: null,
				timeline: null,
				decision_stage: null,
				context: null,
				next_step: input.intent === 'quote_request' ? 'quote_request' : null,
			},
		};
	}

	const normalizedWebsite = website(input.website);
	const icpCategory = input.icp_category;
	const systemStatus = optionalText(input.systemStatus, 160);
	const problems = optionalText(input.problems, 5000);
	const improveFirst = optionalText(input.improveFirst, 160);
	const budget = optionalText(input.budget, 120);
	const timeline = optionalText(input.timeline, 120);
	const decisionStage = optionalText(input.decisionStage, 200);
	const context = optionalText(input.context, 5000);
	const nextStep = optionalText(input.nextStep, 160);

	if (
		normalizedWebsite === undefined ||
		context === undefined ||
		!isPublicIcpCategory(icpCategory) ||
		systemStatus === undefined ||
		problems === undefined ||
		improveFirst === undefined ||
		budget === undefined ||
		timeline === undefined ||
		decisionStage === undefined ||
		nextStep === undefined
	) {
		return { success: false };
	}

	return {
		success: true,
		honeypot: Boolean(input.honeypot?.trim()),
		data: {
			...base,
			website: normalizedWebsite,
			industry: icpCategory,
			icp_category: icpCategory,
			system_status: systemStatus,
			problems,
			improve_first: improveFirst,
			budget,
			timeline,
			decision_stage: decisionStage,
			context,
			next_step: nextStep,
		},
	};
}
