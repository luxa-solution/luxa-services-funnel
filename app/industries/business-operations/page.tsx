import { pageMetadata } from '@/lib/seo';

import { IndustryPage } from '@/components/marketing/industry-page';
import { getLocalizedIndustries } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata = pageMetadata(
	'/industries/business-operations',
	'Luxa for Business Operations',
	'Luxa builds dashboards and internal tools to connect job status, approvals, and reporting for teams managing deliveries, orders, and daily operations.',
);

export default async function BusinessOperationsIndustryPage() {
	const locale = await getServerLocale();
	const industry = getLocalizedIndustries(locale).find(
		(item) => item.slug === 'business-operations',
	)!;

	return <IndustryPage industry={industry} />;
}
