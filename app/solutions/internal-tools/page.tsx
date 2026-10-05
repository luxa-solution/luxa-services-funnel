import { pageMetadata } from '@/lib/seo';

import { SolutionPage } from '@/components/marketing/solution-page';
import { getLocalizedSolutions } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata = pageMetadata(
	'/solutions/internal-tools',
	'Internal Tools',
	'Luxa builds internal tools that give staff one place to submit requests, review approvals, and track work through to completion.',
);

export default async function InternalToolsPage() {
	const locale = await getServerLocale();
	const solution = getLocalizedSolutions(locale).find(
		(item) => item.slug === 'internal-tools',
	)!;

	return <SolutionPage solution={solution} />;
}
