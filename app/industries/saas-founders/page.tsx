import type { Metadata } from 'next';

import { IndustryPage } from '@/components/marketing/industry-page';
import { getLocalizedIndustries } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: 'Luxa for SaaS Founders',
	description:
		'Luxa builds customer accounts, subscription tools, and admin dashboards for founders developing their software product beyond its first version.',
};

export default async function SaaSFoundersIndustryPage() {
	const locale = await getServerLocale();
	const industry = getLocalizedIndustries(locale).find(
		(item) => item.slug === 'saas-founders',
	)!;

	return <IndustryPage industry={industry} />;
}
