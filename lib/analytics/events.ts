import type { WorkFilter } from '@/data/work-categories';
import type { PublicIcpCategory } from '@/data/icp-categories';

export const FUNNEL_VERSION = '2026-10-product-led-audit' as const;

export type LeadForm = 'platform_audit' | 'quick_start' | 'quote_request';
export type DeviceCategory = 'mobile' | 'tablet' | 'desktop';
export type Industry = PublicIcpCategory;
export type RouteName =
	| 'home'
	| 'solutions'
	| 'solution_detail'
	| 'industries'
	| 'industry_detail'
	| 'case_studies'
	| 'case_study_detail'
	| 'pricing'
	| 'audit'
	| 'book_call'
	| 'about'
	| 'other';
export type LandingSection =
	'hero' | 'selected_work' | 'investment' | 'ideal_fit' | 'platform_audit';
export type CtaLabel =
	| 'platform_audit'
	| 'quick_start'
	| 'schedule_call'
	| 'book_call'
	| 'case_studies'
	| 'pricing_guidance'
	| 'solution'
	| 'case_study'
	| 'email';
export type ProjectType =
	| 'lms'
	| 'dashboard'
	| 'internal_tool'
	| 'saas_portal'
	| 'rebuild'
	| 'not_sure';
export type BudgetRange = 'audit_first' | 'starter' | 'focused' | 'expanded';
export type Timeline =
	'immediate' | 'this_quarter' | 'next_quarter' | 'researching';
export type FormFieldCategory =
	'contact' | 'platform' | 'free_text' | 'readiness' | 'next_step';

type CommonProperties = {
	funnel_version: typeof FUNNEL_VERSION;
	path: string;
	route: RouteName;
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
	step_name:
		| 'quick_start'
		| 'contact'
		| 'platform'
		| 'problems'
		| 'readiness'
		| 'next_step';
	industry_segment?: Industry;
	project_type?: ProjectType;
	budget_range?: BudgetRange;
	timeline?: Timeline;
};

export type AnalyticsEventMap = {
	work_category_selected: CommonProperties & { work_category: WorkFilter };
	industry_navigation: CommonProperties & { industry_slug: string };
	booking_opened: CommonProperties;
	booking_completed: CommonProperties;
	page_view: CommonProperties;
	landing_section_viewed: CommonProperties & { section: LandingSection };
	scroll_depth_reached: CommonProperties & { scroll_depth: 25 | 50 | 75 | 100 };
	navigation_opened: CommonProperties & { navigation: 'mobile' };
	navigation_cta_clicked: CommonProperties & { cta_label: CtaLabel };
	hero_cta_clicked: CommonProperties & { cta_label: CtaLabel };
	solution_cta_clicked: CommonProperties & { cta_label: 'solution' };
	pricing_cta_clicked: CommonProperties & {
		cta_label: 'pricing_guidance' | 'platform_audit' | 'schedule_call';
	};
	case_study_clicked: CommonProperties & {
		cta_label: 'case_study' | 'case_studies';
		project_slug?: string;
		interaction?: 'context' | 'screenshot' | 'live_site';
	};
	book_call_clicked: CommonProperties & {
		cta_label: 'platform_audit' | 'book_call' | 'schedule_call';
	};
	email_clicked: CommonProperties & { cta_label: 'email' };
	outbound_link_clicked: CommonProperties & { link_type: 'social' | 'partner' };
	campaign_link_arrived: CommonProperties & {
		campaign_id: string;
		link_id: string;
	};
	lead_form_started: CommonProperties & { form: LeadForm };
	lead_form_step_completed: FormStepProperties;
	lead_form_submitted: CommonProperties & {
		form: LeadForm;
		industry_segment?: Industry;
		project_type?: ProjectType;
		budget_range?: BudgetRange;
		timeline?: Timeline;
	};
	lead_form_validation_failed: FormStepProperties & {
		field_category: FormFieldCategory;
		reason: 'required' | 'email';
	};
	lead_form_step_back: FormStepProperties;
	lead_form_abandoned: FormStepProperties;
	language_changed: CommonProperties & { from: 'en' | 'ar'; to: 'en' | 'ar' };
	theme_changed: CommonProperties & {
		from: 'system' | 'light' | 'dark';
		to: 'system' | 'light' | 'dark';
	};
};

export type AnalyticsEventName = keyof AnalyticsEventMap;

const commonPropertyNames = [
	'funnel_version',
	'path',
	'route',
	'locale',
	'direction',
	'theme',
	'device_category',
	'landing_page',
	'source',
	'medium',
	'campaign',
	'content',
	'term',
	'campaign_id',
	'link_id',
	'first_touch_campaign_id',
	'first_touch_link_id',
	'last_touch_campaign_id',
	'last_touch_link_id',
	'referrer',
] as const;

function properties(...specific: string[]) {
	return [...commonPropertyNames, ...specific] as readonly string[];
}

export const analyticsPropertyAllowlist: Record<
	AnalyticsEventName,
	readonly string[]
> = {
	work_category_selected: properties('work_category'),
	booking_opened: properties(),
	booking_completed: properties(),
	page_view: properties(),
	landing_section_viewed: properties('section'),
	scroll_depth_reached: properties('scroll_depth'),
	navigation_opened: properties('navigation'),
	navigation_cta_clicked: properties('cta_label'),
	hero_cta_clicked: properties('cta_label'),
	solution_cta_clicked: properties('cta_label'),
	pricing_cta_clicked: properties('cta_label'),
	case_study_clicked: properties('cta_label', 'project_slug', 'interaction'),
	industry_navigation: properties('industry_slug'),
	book_call_clicked: properties('cta_label'),
	email_clicked: properties('cta_label'),
	outbound_link_clicked: properties('link_type'),
	campaign_link_arrived: properties(),
	lead_form_started: properties('form'),
	lead_form_step_completed: properties(
		'form',
		'step',
		'step_name',
		'industry_segment',
		'project_type',
		'budget_range',
		'timeline',
	),
	lead_form_submitted: properties(
		'form',
		'industry_segment',
		'project_type',
		'budget_range',
		'timeline',
	),
	lead_form_validation_failed: properties(
		'form',
		'step',
		'step_name',
		'industry_segment',
		'project_type',
		'budget_range',
		'timeline',
		'field_category',
		'reason',
	),
	lead_form_step_back: properties(
		'form',
		'step',
		'step_name',
		'industry_segment',
		'project_type',
		'budget_range',
		'timeline',
	),
	lead_form_abandoned: properties(
		'form',
		'step',
		'step_name',
		'industry_segment',
		'project_type',
		'budget_range',
		'timeline',
	),
	language_changed: properties('from', 'to'),
	theme_changed: properties('from', 'to'),
};

export const analyticsEventNames = Object.keys(
	analyticsPropertyAllowlist,
) as AnalyticsEventName[];

// Umami limits event names to 50 characters.
if (analyticsEventNames.some((event) => event.length > 50)) {
	throw new Error('An Umami event name exceeds 50 characters.');
}
