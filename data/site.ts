import type { CTA } from '@/types/marketing';

export const site = {
	name: 'Luxa',
	description:
		'Luxa designs and builds secure business systems — custom dashboards, LMS platforms, internal tools, and SaaS portals — tailored to your workflow, users, and growth plan.',
	primaryCTA: {
		label: 'Book a Platform Audit',
		href: '/audit',
	} satisfies CTA,
	secondaryCTA: {
		label: 'View Case Studies',
		href: '/case-studies',
	} satisfies CTA,
	verticals: [
		'Luxa for Education',
		'Luxa for Healthcare Training',
		'Luxa for Business Operations',
		'Luxa for SaaS Founders',
	],
	capabilities: [
		'Dashboards',
		'LMS platforms',
		'Internal tools',
		'SaaS portals',
		'Payments',
		'Role-based access',
		'Reporting',
		'Workflow automation',
	],
} as const;
