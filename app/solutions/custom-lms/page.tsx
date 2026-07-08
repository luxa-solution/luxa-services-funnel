import type { Metadata } from 'next';

import { SolutionPage } from '@/components/marketing/solution-page';
import { getLocalizedSolutions } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: 'Custom LMS Platforms',
	description:
		'Luxa builds custom LMS platforms for course businesses, academies, and training companies, student portals, paid enrollment, course delivery, and admin operations.',
};

export default async function CustomLMSPage() {
	const locale = await getServerLocale();
	const solution = getLocalizedSolutions(locale).find(
		(item) => item.slug === 'custom-lms',
	)!;

	return <SolutionPage solution={solution} />;
}
