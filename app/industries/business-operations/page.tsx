import type { Metadata } from 'next';

import { IndustryPage } from '@/components/marketing/industry-page';
import { getLocalizedIndustries } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: 'Luxa for Business Operations',
	description:
		'Dashboards and internal systems for operations teams, executive overviews, approval workflows, audit logs, and reporting that replaces spreadsheet coordination.',
};

export default async function BusinessOperationsIndustryPage() {
	const locale = await getServerLocale();
	const industry = getLocalizedIndustries(locale).find(
		(item) => item.slug === 'business-operations',
	)!;

	return <IndustryPage industry={industry} />;
}
