import type { Metadata } from 'next';

import { IndustryPage } from '@/components/marketing/industry-page';
import { getLocalizedIndustries } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: 'Luxa for SaaS Founders',
	description:
		'Portal and platform builds for SaaS founders, auth, billing, customer dashboards, and admin consoles engineered from validated MVP to scalable platform.',
};

export default async function SaaSFoundersIndustryPage() {
	const locale = await getServerLocale();
	const industry = getLocalizedIndustries(locale).find(
		(item) => item.slug === 'saas-founders',
	)!;

	return <IndustryPage industry={industry} />;
}
