import type { CTA } from '@/types/marketing';

export const site = {
	name: 'Luxa',
	description:
		'Luxa designs dashboards, LMS platforms, and internal systems that bring workflows, reporting, users, and payments into one operating layer.',
	/** Central contact details used by every booking and email CTA. */
	contact: {
		email: 'hello@luxa.example',
		calendlyUrl: 'https://calendly.com/luxasolution',
	},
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

export const mailtoHref = `mailto:${site.contact.email}`;
