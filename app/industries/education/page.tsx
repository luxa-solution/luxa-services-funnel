import { pageMetadata } from '@/lib/seo';

import { IndustryPage } from '@/components/marketing/industry-page';
import { getLocalizedIndustries } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata = pageMetadata(
	'/industries/education',
	'Luxa for Education',
	'Luxa builds learning and admin platforms that connect student enrolment, fees, lessons, and progress for schools and online academies.',
);

export default async function EducationIndustryPage() {
	const locale = await getServerLocale();
	const industry = getLocalizedIndustries(locale).find(
		(item) => item.slug === 'education',
	)!;

	return <IndustryPage industry={industry} />;
}
