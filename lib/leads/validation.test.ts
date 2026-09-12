import { describe, expect, it } from 'vitest';

import { investmentRanges } from '../../data/business';
import { publicIcpCategories } from '../../data/icp-categories';
import type { LeadSubmissionInput } from './types';
import { validateLeadSubmission } from './validation';

const base = {
	idempotencyKey: '1f41f29d-b04a-4ee6-8bbd-5af56a807f12',
	locale: 'en' as const,
	pathname: '/audit',
	attribution: {
		landing_page: '/?private=value',
		source: 'linkedin',
		campaign: 'launch',
	},
	honeypot: '',
	fullName: 'Alex Rivera',
	email: 'Alex@Example.com',
	company: 'Acme',
};

const audit: LeadSubmissionInput = {
	...base,
	formType: 'platform_audit',
	website: 'https://example.com',
	projectType: 'LMS / education platform',
	icp_category: 'school',
	systemStatus: 'Spreadsheets and manual tools',
	problems: 'Reporting takes too long.',
	improveFirst: 'Reporting and visibility',
	budget: investmentRanges.focused,
	timeline: 'This quarter',
	decisionStage: 'I can approve this',
	context: '',
	nextStep: 'Email me first',
};

describe('lead submission validation', () => {
	it('saves quote intent and optional project context without requiring a company', () => {
		const quote = {
			...base,
			company: undefined,
			pathname: '/pricing',
			formType: 'quick_start' as const,
			intent: 'quote_request' as const,
			projectType: 'Not sure',
			icp_category: 'school' as const,
		};
		for (const projectNote of [
			undefined,
			'  Connect our existing reporting tools.  ',
		]) {
			const result = validateLeadSubmission({ ...quote, projectNote });
			expect(result.success).toBe(true);
			if (result.success)
				expect(result.data).toMatchObject({
					form_type: 'quick_start',
					next_step: 'quote_request',
					pathname: '/pricing',
					company: null,
					icp_category: 'school',
					problems: projectNote?.trim() ?? null,
				});
		}
		for (const invalid of [
			{ intent: 'unknown' },
			{ icp_category: undefined },
			{ projectNote: 'x'.repeat(1001) },
		]) {
			expect(
				validateLeadSubmission({
					...quote,
					...invalid,
				} as unknown as LeadSubmissionInput).success,
			).toBe(false);
		}
		const general = validateLeadSubmission({ ...quote, intent: undefined });
		if (general.success) expect(general.data.next_step).toBeNull();
		expect(general.success).toBe(true);
	});
	it('persists every public hero segment and rejects internal qualification', () => {
		for (const category of publicIcpCategories) {
			const result = validateLeadSubmission({
				...base,
				formType: 'quick_start',
				projectType: 'Not sure',
				icp_category: category.value,
			});
			expect(result.success).toBe(true);
			if (result.success)
				expect(result.data).toMatchObject({
					industry: category.value,
					icp_category: category.value,
				});
		}
		expect(
			validateLeadSubmission({
				...base,
				formType: 'quick_start',
				projectType: 'Not sure',
				icp_category: 'not_icp',
			} as unknown as LeadSubmissionInput).success,
		).toBe(false);
	});
	it('accepts a three-field enquiry without inventing company information', () => {
		const result = validateLeadSubmission({
			...base,
			company: undefined,
			formType: 'quick_start',
			projectType: 'Not sure',
		});
		expect(result.success).toBe(true);
		if (result.success) expect(result.data.company).toBeNull();
	});

	it('accepts a minimal audit and preserves absent qualification as null', () => {
		const result = validateLeadSubmission({
			...base,
			company: undefined,
			formType: 'platform_audit',
			projectType: 'Dashboard',
			icp_category: 'other',
		});
		expect(result.success).toBe(true);
		if (result.success)
			expect(result.data).toMatchObject({
				company: null,
				website: null,
				problems: null,
				budget: null,
				timeline: null,
				decision_stage: null,
			});
	});

	it('rejects malformed optional information instead of silently dropping it', () => {
		expect(
			validateLeadSubmission({ ...audit, company: 'x'.repeat(161) }).success,
		).toBe(false);
		expect(
			validateLeadSubmission({ ...audit, context: 'x'.repeat(5001) }).success,
		).toBe(false);
		expect(
			validateLeadSubmission({ ...audit, website: 'x'.repeat(501) }).success,
		).toBe(false);
	});

	it('normalizes a valid quick-start lead', () => {
		const result = validateLeadSubmission({
			...base,
			formType: 'quick_start',
			projectType: 'Dashboard',
		});
		expect(result.success).toBe(true);
		if (!result.success) return;
		expect(result.data).toMatchObject({
			form_type: 'quick_start',
			email: 'alex@example.com',
			project_type: 'Dashboard',
		});
	});

	it('accepts the complete audit and normalizes its URL', () => {
		const result = validateLeadSubmission(audit);
		expect(result.success).toBe(true);
		if (!result.success) return;
		expect(result.data.website).toBe('https://example.com/');
		expect(result.data.icp_category).toBe('school');
		expect(result.data.industry).toBe('school');
		expect(result.data.context).toBeNull();
	});

	it('rejects internal and unknown ICP classifications from the public form', () => {
		expect(
			validateLeadSubmission({
				...audit,
				icp_category: 'not_icp',
			} as unknown as LeadSubmissionInput).success,
		).toBe(false);
		expect(
			validateLeadSubmission({
				...audit,
				icp_category: 'unknown',
			} as unknown as LeadSubmissionInput).success,
		).toBe(false);
	});

	it('rejects invalid email and website values', () => {
		expect(
			validateLeadSubmission({ ...audit, email: 'not-an-email' }).success,
		).toBe(false);
		expect(
			validateLeadSubmission({ ...audit, website: 'javascript:alert(1)' })
				.success,
		).toBe(false);
	});

	it('rejects overlong free text', () => {
		expect(
			validateLeadSubmission({ ...audit, problems: 'x'.repeat(5001) }).success,
		).toBe(false);
	});

	it('detects a filled honeypot without rejecting the public response', () => {
		const result = validateLeadSubmission({ ...audit, honeypot: 'bot value' });
		expect(result.success).toBe(true);
		if (result.success) expect(result.honeypot).toBe(true);
	});
});
