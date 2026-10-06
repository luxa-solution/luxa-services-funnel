import { pageMetadata } from '@/lib/seo';

import { IndustryPage } from '@/components/marketing/industry-page';
import { getLocalizedIndustries } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata = pageMetadata(
	'/industries/saas-founders',
	'Luxa for SaaS Founders',
	'Luxa builds customer accounts, subscription tools, and admin dashboards for founders developing their software product beyond its first version.',
);

export default async function SaaSFoundersIndustryPage() {
	const locale = await getServerLocale();
	const industry = getLocalizedIndustries(locale).find(
		(item) => item.slug === 'saas-founders',
	)!;

	return <IndustryPage industry={industry} />;
}
