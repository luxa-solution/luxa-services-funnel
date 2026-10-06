import type { Attribution } from '@/lib/analytics/attribution';
import type { PublicIcpCategory } from '@/data/icp-categories';

export type LeadFormType = 'quick_start' | 'platform_audit';

type BaseLeadSubmission = {
	idempotencyKey: string;
	formType: LeadFormType;
	locale: 'en' | 'ar';
	pathname: string;
	attribution: Attribution | null;
	honeypot?: string;
	fullName: string;
	email: string;
	company?: string;
};

export type QuickStartSubmission = BaseLeadSubmission & {
	formType: 'quick_start';
	projectType: string;
	icp_category?: PublicIcpCategory;
	intent?: 'quote_request';
	projectNote?: string;
};

export type PlatformAuditSubmission = BaseLeadSubmission & {
	formType: 'platform_audit';
	website?: string;
	projectType: string;
	icp_category: PublicIcpCategory;
	systemStatus?: string;
	problems?: string;
	improveFirst?: string;
	budget?: string;
	timeline?: string;
	decisionStage?: string;
	context?: string;
	nextStep?: string;
};

export type LeadSubmissionInput =
	| QuickStartSubmission
	| PlatformAuditSubmission;

export type LeadSubmissionResult =
	| { success: true; submissionId: string }
	| {
			success: false;
			code: 'invalid' | 'rate_limited' | 'configuration' | 'unavailable';
	  };

export type ValidatedLeadSubmission = {
	idempotency_key: string;
	form_type: LeadFormType;
	locale: 'en' | 'ar';
	pathname: string;
	full_name: string;
	email: string;
	company: string | null;
	website: string | null;
	project_type: string;
	industry: string | null;
	icp_category: PublicIcpCategory | null;
	system_status: string | null;
	problems: string | null;
	improve_first: string | null;
	budget: string | null;
	timeline: string | null;
	decision_stage: string | null;
	context: string | null;
	next_step: string | null;
	attribution: Record<string, string>;
};
