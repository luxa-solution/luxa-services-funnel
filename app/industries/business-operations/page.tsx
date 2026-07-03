import type { Metadata } from 'next';

import { IndustryPage } from '@/components/marketing/industry-page';
import { industries } from '@/data/industries';

const industry = industries.find(
	(item) => item.slug === 'business-operations',
)!;

export const metadata: Metadata = {
	title: 'Luxa for Business Operations',
	description:
		'Dashboards and internal systems for operations teams — executive overviews, approval workflows, audit logs, and reporting that replaces spreadsheet coordination.',
};

export default function BusinessOperationsIndustryPage() {
	return <IndustryPage industry={industry} />;
}
