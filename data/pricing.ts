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
		name: 'Full software build',
		range: investmentRanges.starter,
		description:
			'Indicative guidance for a scoped platform. Complexity and web plus mobile requirements determine the final quote.',
		bestFor: ['Single workflow', 'Small portal', 'Focused dashboard'],
		includes: [
			'A plan for the agreed tasks and screens',
			'UX/UI design and build',
			'Role-based access and launch support',
		],
	},
	{
		id: 'focused',
		name: 'Fixes & improvements',
		range: 'Quoted to scope',
		description:
			'A focused change to an existing system, workflow, or integration. Agree the work and price before implementation.',
		bestFor: ['Custom LMS', 'Internal operations system', 'SaaS portal MVP'],
		includes: [
			'Review of the affected workflow',
			'A scoped fix or integration',
			'Testing and handover of the change',
		],
	},
	{
		id: 'expanded',
		name: 'Architecture & design',
		range: 'Quoted to scope',
		description:
			'Plan the system or design the experience before committing to development. Agree the outputs and fee for this engagement.',
		bestFor: ['Multi-role systems', 'Integrated workflows', 'Longer roadmap'],
		includes: [
			'Architecture and workflow planning',
			'Interface design and prototyping',
			'Implementation priorities and phases',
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
