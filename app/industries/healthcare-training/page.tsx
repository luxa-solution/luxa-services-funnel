import { pageMetadata } from '@/lib/seo';

import { IndustryPage } from '@/components/marketing/industry-page';
import { getLocalizedIndustries } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata = pageMetadata(
	'/industries/healthcare-training',
	'Luxa for Healthcare Training',
	'Luxa builds software for hospital and clinic training teams to organise assignments, completion records, reminders, and renewals.',
);

export default async function HealthcareTrainingIndustryPage() {
	const locale = await getServerLocale();
	const industry = getLocalizedIndustries(locale).find(
		(item) => item.slug === 'healthcare-training',
	)!;

	return <IndustryPage industry={industry} />;
}
