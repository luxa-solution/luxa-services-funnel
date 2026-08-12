import type { PublicIcpCategory } from '@/data/icp-categories';

export const FUNNEL_VERSION = '2026-08' as const;

export type LeadForm = 'platform_audit' | 'quick_start';
export type DeviceCategory = 'mobile' | 'tablet' | 'desktop';
export type Industry = PublicIcpCategory;

type CommonProperties = {
	funnel_version: typeof FUNNEL_VERSION;
	pathname: string;
	locale: 'en' | 'ar';
	direction: 'ltr' | 'rtl';
	theme: 'light' | 'dark';
	device_category: DeviceCategory;
	landing_page?: string;
	source?: string;
	medium?: string;
	campaign?: string;
	content?: string;
	term?: string;
	campaign_id?: string;
	link_id?: string;
	first_touch_campaign_id?: string;
	first_touch_link_id?: string;
	last_touch_campaign_id?: string;
	last_touch_link_id?: string;
	referrer?: string;
};

type FormStepProperties = CommonProperties & {
	form: LeadForm;
	step: number;
	step_name: string;
	industry?: Industry;
	icp_category?: PublicIcpCategory;
};

export type AnalyticsEventMap = {
	campaign_link_arrived: CommonProperties & {
		campaign_id: string;
		link_id: string;
	};
	lead_form_started: CommonProperties & { form: LeadForm };
	lead_form_step_completed: FormStepProperties;
	lead_form_submitted: CommonProperties & {
		form: LeadForm;
		submission_id: string;
		industry?: Industry;
		icp_category?: PublicIcpCategory;
	};
	book_call_clicked: CommonProperties & {
		action: 'platform_audit' | 'book_call_page' | 'schedule_call';
		placement: string;
	};
	email_clicked: CommonProperties & { placement: string };
	pricing_cta_clicked: CommonProperties & {
		cta: 'platform_audit' | 'schedule_call';
		placement: string;
	};
	case_study_clicked: CommonProperties & { placement: string };
	lead_form_validation_failed: FormStepProperties & { reason: 'required' | 'email' };
	lead_form_step_back: FormStepProperties;
	lead_form_abandoned: FormStepProperties;
	language_changed: CommonProperties & { from: 'en' | 'ar'; to: 'en' | 'ar' };
	theme_changed: CommonProperties & {
		from: 'system' | 'light' | 'dark';
		to: 'system' | 'light' | 'dark';
	};
};

export type AnalyticsEventName = keyof AnalyticsEventMap;

export const analyticsEventNames = [
	'campaign_link_arrived',
	'lead_form_started',
	'lead_form_step_completed',
	'lead_form_submitted',
	'book_call_clicked',
	'email_clicked',
	'pricing_cta_clicked',
	'case_study_clicked',
	'lead_form_validation_failed',
	'lead_form_step_back',
	'lead_form_abandoned',
	'language_changed',
	'theme_changed',
] as const satisfies readonly AnalyticsEventName[];

// Umami limits event names to 50 characters.
if (analyticsEventNames.some((event) => event.length > 50)) {
	throw new Error('An Umami event name exceeds 50 characters.');
}
