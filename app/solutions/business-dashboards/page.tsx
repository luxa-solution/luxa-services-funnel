import type { Metadata } from 'next';

import { SolutionPage } from '@/components/marketing/solution-page';
import { solutions } from '@/data/solutions';

const solution = solutions.find((item) => item.slug === 'business-dashboards')!;

export const metadata: Metadata = {
	title: 'Business Dashboards',
	description:
		'Luxa builds operational dashboards — executive overviews, approval workflows, payments, audit logs, and role-based reporting for teams replacing manual coordination.',
};

export default function BusinessDashboardsPage() {
	return <SolutionPage solution={solution} />;
}
