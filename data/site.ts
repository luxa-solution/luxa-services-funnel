import type { CTA } from '@/types/marketing';
import { business } from '@/data/business';

export const site = {
	name: business.brandName,
	url: business.websiteUrl,
	description:
		'Luxa builds custom learning platforms, dashboards, internal tools, and customer portals that help teams manage records, follow up on work, and serve their users.',
	/** Central contact details used by every booking and email CTA. */
	contact: {
		email: business.contact.email,
		calendlyUrl: business.contact.bookingUrl,
	},
	primaryCTA: {
		label: 'Book a Platform Audit',
		href: '/book-call',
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
