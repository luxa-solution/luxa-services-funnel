import type { FooterGroup, NavItem } from '@/types/marketing';

export const mainNavigation: NavItem[] = [
	{
		label: 'Solutions',
		href: '/solutions/custom-lms',
		items: [
			{
				label: 'Custom LMS Platforms',
				href: '/solutions/custom-lms',
				description: 'Course delivery, enrollment, and learner operations',
			},
			{
				label: 'Business Dashboards',
				href: '/solutions/business-dashboards',
				description: 'Operational visibility for teams and leadership',
			},
			{
				label: 'Internal Tools',
				href: '/solutions/internal-tools',
				description: 'Replace spreadsheets and manual coordination',
			},
			{
				label: 'SaaS Portals',
				href: '/solutions/saas-portals',
				description: 'Customer and admin surfaces for product teams',
			},
		],
	},
	{
		label: 'Industries',
		href: '/industries/education',
		items: [
			{
				label: 'Education',
				href: '/industries/education',
				description: 'Luxa for Education',
			},
			{
				label: 'Healthcare Training',
				href: '/industries/healthcare-training',
				description: 'Luxa for Healthcare Training',
			},
			{
				label: 'Business Operations',
				href: '/industries/business-operations',
				description: 'Luxa for Business Operations',
			},
			{
				label: 'SaaS Founders',
				href: '/industries/saas-founders',
				description: 'Luxa for SaaS Founders',
			},
		],
	},
	{ label: 'Selected Work', href: '/case-studies' },
	{ label: 'Pricing', href: '/pricing' },
	{ label: 'About', href: '/about' },
];

export const footerGroups: FooterGroup[] = [
	{
		label: 'Solutions',
		items: [
			{ label: 'Custom LMS Platforms', href: '/solutions/custom-lms' },
			{ label: 'Business Dashboards', href: '/solutions/business-dashboards' },
			{ label: 'Internal Tools', href: '/solutions/internal-tools' },
			{ label: 'SaaS Portals', href: '/solutions/saas-portals' },
		],
	},
	{
		label: 'Industries',
		items: [
			{ label: 'Education', href: '/industries/education' },
			{ label: 'Healthcare Training', href: '/industries/healthcare-training' },
			{ label: 'Business Operations', href: '/industries/business-operations' },
			{ label: 'SaaS Founders', href: '/industries/saas-founders' },
		],
	},
	{
		label: 'Company',
		items: [
			{ label: 'About', href: '/about' },
			{ label: 'Selected Work', href: '/case-studies' },
			{ label: 'Pricing', href: '/pricing' },
			{ label: 'Book a Call', href: '/book-call' },
		],
	},
];

export const footerNavigation: NavItem[] = [
	{ label: 'Platform Audit', href: '/audit' },
	{ label: 'Book a Call', href: '/book-call' },
	{ label: 'Selected Work', href: '/case-studies' },
];
