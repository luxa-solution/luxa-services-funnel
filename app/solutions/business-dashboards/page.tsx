import type { Metadata } from 'next';

import { SolutionPage } from '@/components/marketing/solution-page';
import { getLocalizedSolutions } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: 'Business Dashboards',
	description:
		'Luxa builds operational dashboards, executive overviews, approval workflows, payments, audit logs, and role-based reporting for teams replacing manual coordination.',
};

export default async function BusinessDashboardsPage() {
	const locale = await getServerLocale();
	const solution = getLocalizedSolutions(locale).find(
		(item) => item.slug === 'business-dashboards',
	)!;

	return <SolutionPage solution={solution} />;
}
