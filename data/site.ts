import type { CTA } from '@/types/marketing';

export const site = {
	name: 'Luxa',
	description:
		'Luxa designs dashboards, LMS platforms, and internal systems that bring workflows, reporting, users, and payments into one operating layer.',
	/**
	 * Contact placeholders, swap these two values when the real inbox and
	 * scheduling link exist. Everything on the site reads from here.
	 */
	contact: {
		email: 'hello@luxa.example',
		calendlyUrl: 'https://calendly.com/luxa/consultation',
	},
	primaryCTA: {
		label: 'Discuss Your Build',
		href: '/book-call',
	} satisfies CTA,
	secondaryCTA: {
		label: 'View Selected Work',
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
