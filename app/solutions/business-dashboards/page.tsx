import type { Metadata } from 'next';

import { SolutionPage } from '@/components/marketing/solution-page';
import { getLocalizedSolutions } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: 'Business Dashboards',
	description:
		'Custom dashboards from Luxa to bring sales, outstanding tasks, and team responsibilities together without collecting updates from several tools.',
};

export default async function BusinessDashboardsPage() {
	const locale = await getServerLocale();
	const solution = getLocalizedSolutions(locale).find(
		(item) => item.slug === 'business-dashboards',
	)!;

	return <SolutionPage solution={solution} />;
}
