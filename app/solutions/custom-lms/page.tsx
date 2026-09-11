import type { Metadata } from 'next';

import { SolutionPage } from '@/components/marketing/solution-page';
import { getLocalizedSolutions } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: 'Custom LMS Platforms',
	description:
		'Custom learning platforms from Luxa that connect enrolment, payments, lessons, and student progress with the way your team teaches.',
};

export default async function CustomLMSPage() {
	const locale = await getServerLocale();
	const solution = getLocalizedSolutions(locale).find(
		(item) => item.slug === 'custom-lms',
	)!;

	return <SolutionPage solution={solution} />;
}
