import type { Metadata } from 'next';

import { SolutionPage } from '@/components/marketing/solution-page';
import { getLocalizedSolutions } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: 'SaaS Portals',
	description:
		'Luxa builds SaaS portal platforms for founders, auth, billing, customer dashboards, admin consoles, and API integrations engineered from MVP to scale.',
};

export default async function SaaSPortalsPage() {
	const locale = await getServerLocale();
	const solution = getLocalizedSolutions(locale).find(
		(item) => item.slug === 'saas-portals',
	)!;

	return <SolutionPage solution={solution} />;
}
