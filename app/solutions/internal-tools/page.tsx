import type { Metadata } from 'next';

import { SolutionPage } from '@/components/marketing/solution-page';
import { solutions } from '@/data/solutions';

const solution = solutions.find((item) => item.slug === 'internal-tools')!;

export const metadata: Metadata = {
	title: 'Internal Tools',
	description:
		'Luxa builds internal tools that replace spreadsheets and manual coordination — staff workflows, approvals, internal portals, and reporting with role-based permissions.',
};

export default function InternalToolsPage() {
	return <SolutionPage solution={solution} />;
}
