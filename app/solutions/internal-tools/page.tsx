import type { Metadata } from 'next';

import { SolutionPage } from '@/components/marketing/solution-page';
import { getLocalizedSolutions } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: 'Internal Tools',
	description:
		'Luxa builds internal tools that replace spreadsheets and manual coordination, staff workflows, approvals, internal portals, and reporting with role-based permissions.',
};

export default async function InternalToolsPage() {
	const locale = await getServerLocale();
	const solution = getLocalizedSolutions(locale).find(
		(item) => item.slug === 'internal-tools',
	)!;

	return <SolutionPage solution={solution} />;
}
