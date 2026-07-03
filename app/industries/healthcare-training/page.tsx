import type { Metadata } from 'next';

import { IndustryPage } from '@/components/marketing/industry-page';
import { industries } from '@/data/industries';

const industry = industries.find(
	(item) => item.slug === 'healthcare-training',
)!;

export const metadata: Metadata = {
	title: 'Luxa for Healthcare Training',
	description:
		'Training platforms for healthcare training teams — structured delivery, progress visibility, coordinator dashboards, and audit-ready training records.',
};

export default function HealthcareTrainingIndustryPage() {
	return <IndustryPage industry={industry} />;
}
