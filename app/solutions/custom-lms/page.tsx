import type { Metadata } from 'next';

import { SolutionPage } from '@/components/marketing/solution-page';
import { solutions } from '@/data/solutions';

const solution = solutions.find((item) => item.slug === 'custom-lms')!;

export const metadata: Metadata = {
	title: 'Custom LMS Platforms',
	description:
		'Luxa builds custom LMS platforms for course businesses, academies, and training companies — student portals, paid enrollment, course delivery, and admin operations.',
};

export default function CustomLMSPage() {
	return <SolutionPage solution={solution} />;
}
