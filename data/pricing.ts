import type { PricingRange } from '@/types/marketing';
import { investmentRanges } from '@/data/business';

export const pricingRanges: PricingRange[] = [
	{
		id: 'audit',
		name: 'Audit & Scope',
		range: 'Exploratory',
		description:
			'For teams that need help deciding what to build and what to leave for later.',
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
			'One main task, a small internal tool, or a dashboard for a specific team.',
		bestFor: ['Single workflow', 'Small portal', 'Focused dashboard'],
		includes: [
			'A plan for the agreed tasks and screens',
			'UX/UI design and build',
			'Role-based access and launch support',
		],
	},
	{
		id: 'focused',
		name: 'Focused Platform',
		range: investmentRanges.focused,
		description:
			'Several connected tasks and user roles, with payments or reporting where needed.',
		bestFor: ['Custom LMS', 'Internal operations system', 'SaaS portal MVP'],
		includes: [
			'Full blueprint: roles, data model, workflows',
			'Screens for your team and users',
			'Payments, reporting, and structured launch',
		],
	},
	{
		id: 'expanded',
		name: 'Expanded Platform',
		range: investmentRanges.expanded,
		description:
			'A broader system with more integrations, complex processes, or several planned releases.',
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
			'Each role may need different screens, permissions, and tests: for example, a manager, instructor, or student.',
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
