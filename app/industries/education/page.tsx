import type { Metadata } from 'next';

import { IndustryPage } from '@/components/marketing/industry-page';
import { getLocalizedIndustries } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: 'Luxa for Education',
	description:
		'Custom learning platforms for education businesses, student portals, paid enrollment, course delivery, instructor tools, and admin operations built around your program.',
};

export default async function EducationIndustryPage() {
	const locale = await getServerLocale();
	const industry = getLocalizedIndustries(locale).find(
		(item) => item.slug === 'education',
	)!;

	return <IndustryPage industry={industry} />;
}
