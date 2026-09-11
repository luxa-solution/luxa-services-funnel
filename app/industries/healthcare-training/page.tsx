import type { Metadata } from 'next';

import { IndustryPage } from '@/components/marketing/industry-page';
import { getLocalizedIndustries } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: 'Luxa for Healthcare Training',
	description:
		'Luxa builds software for hospital and clinic training teams to organise assignments, completion records, reminders, and renewals.',
};

export default async function HealthcareTrainingIndustryPage() {
	const locale = await getServerLocale();
	const industry = getLocalizedIndustries(locale).find(
		(item) => item.slug === 'healthcare-training',
	)!;

	return <IndustryPage industry={industry} />;
}
