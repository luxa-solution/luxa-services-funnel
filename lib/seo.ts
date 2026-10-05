import type { Metadata } from 'next';
import { site } from '@/data/site';

// Use the confirmed live hostname until the custom domain is renewed.
export const siteUrl = (
	process.env.NEXT_PUBLIC_SITE_URL || 'https://luxa-funnel.vercel.app'
).replace(/\/$/, '');
export const corePaths = [
	'/',
	'/solutions',
	'/industries/education',
	'/industries/healthcare-training',
	'/industries/business-operations',
	'/industries/saas-founders',
	'/case-studies',
	'/pricing',
	'/audit',
	'/book-call',
	'/about',
];

export function pageMetadata(
	path: string,
	title: string,
	description: string,
	image = '/images/luxa-social.png',
): Metadata {
	return {
		title: { absolute: title + ' | Luxa' },
		description,
		...(siteUrl ? { alternates: { canonical: siteUrl + path } } : {}),
		openGraph: {
			title: title + ' | Luxa',
			description,
			siteName: 'Luxa',
			type: 'website',
			...(siteUrl ? { url: siteUrl + path } : {}),
			images: [
				{
					url: image,
					alt: 'Luxa · custom business systems and Platform Audits',
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
			title: title + ' | Luxa',
			description,
			images: [image],
		},
	};
}
export function breadcrumbSchema(items: { name: string; path: string }[]) {
	if (!siteUrl) return null;
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: item.name,
			item: siteUrl + item.path,
		})),
	};
}
export const organisationSchema = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'Organization',
			name: 'Luxa',
			description: site.description,
			...(siteUrl ? { url: siteUrl, '@id': siteUrl + '/#organization' } : {}),
		},
		...(siteUrl
			? [
					{
						'@type': 'WebSite',
						name: 'Luxa',
						url: siteUrl,
						publisher: { '@id': siteUrl + '/#organization' },
					},
				]
			: []),
	],
};

export function serviceSchema(name: string, description: string, path: string) {
	return {
		'@context': 'https://schema.org',
		'@type': 'Service',
		name,
		description,
		url: siteUrl + path,
		provider: { '@id': siteUrl + '/#organization' },
	};
}
