import type { Metadata } from 'next';

import { IndustryPage } from '@/components/marketing/industry-page';
import { industries } from '@/data/industries';

const industry = industries.find((item) => item.slug === 'education')!;

export const metadata: Metadata = {
	title: 'Luxa for Education',
	description:
		'Custom learning platforms for education businesses — student portals, paid enrollment, course delivery, instructor tools, and admin operations built around your program.',
};

export default function EducationIndustryPage() {
	return <IndustryPage industry={industry} />;
}
