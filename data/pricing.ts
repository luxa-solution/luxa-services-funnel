import type { PricingRange } from '@/types/marketing';
import { investmentRanges } from '@/data/business';

export const pricingRanges: PricingRange[] = [
	{
		id: 'audit',
		name: 'Audit & Scope',
		range: 'Exploratory',
		description:
			'For teams that need Luxa to map the platform opportunity before committing to a build.',
		bestFor: [
			'Unclear scope',
			'Multiple workflow pains',
			'Early platform planning',
		],
		includes: [
			'Workflow and tooling review',
			'Platform gap analysis',
			'Recommended build path with ranges',
		],
	},
	{
		id: 'starter',
		name: 'Starter Build',
		range: investmentRanges.starter,
		description:
			'A focused platform surface: one core workflow, a tight dashboard, or a small internal tool done properly.',
		bestFor: ['Single workflow', 'Small portal', 'Focused dashboard'],
		includes: [
			'System blueprint for the scoped surface',
			'UX/UI design and build',
			'Role-based access and launch support',
		],
	},
	{
		id: 'focused',
		name: 'Focused Platform',
		range: investmentRanges.focused,
		description:
			'A fuller platform with multiple roles, workflows, payments, and a complete user experience.',
		bestFor: ['Custom LMS', 'Internal operations system', 'SaaS portal MVP'],
		includes: [
			'Full blueprint: roles, data model, workflows',
			'Designed admin and user surfaces',
			'Payments, reporting, and structured launch',
		],
	},
	{
		id: 'expanded',
		name: 'Expanded Platform',
		range: investmentRanges.expanded,
		description:
			'A larger platform effort with deeper workflow complexity, integrations, or multi-phase expansion.',
		bestFor: ['Multi-role systems', 'Integrated workflows', 'Longer roadmap'],
		includes: [
			'Phased delivery plan',
			'Integrations and advanced workflows',
			'Ongoing iteration partnership',
		],
	},
];

export const pricingFactors = [
	{
		title: 'Roles and permissions',
		description:
			'Each user role adds screens, rules, and testing surface: admin, manager, instructor, student, or staff.',
	},
	{
		title: 'Workflow complexity',
		description:
			'Simple record management costs less than multi-step approvals, scheduling, or automation.',
	},
	{
		title: 'Payments and billing',
		description:
			'One-time checkout is simpler than subscriptions, cohort pricing, payouts, or invoicing.',
	},
	{
		title: 'Integrations',
		description:
			'Connecting CRMs, calendars, video, email, or other existing tools adds scope that the audit maps up front.',
	},
	{
		title: 'Data migration',
		description:
			'Moving existing records out of spreadsheets or legacy tools cleanly takes deliberate work.',
	},
	{
		title: 'Reporting depth',
		description:
			'Live dashboards and scheduled exports vary in effort depending on what decisions they must support.',
	},
];

export const pricingIncluded = [
	'System blueprint before development starts',
	'UX/UI design for every core workflow',
	'Role-based access enforced server-side',
	'Structured testing before launch',
	'Documentation and handover',
	'A clear path for future phases',
];

export const pricingExcluded = [
	'Ongoing content production or course creation',
	'Marketing website copywriting beyond the platform',
	'Third-party tool subscription costs',
	'Open-ended scope without a blueprint',
];
