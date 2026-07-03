import type { Metadata } from 'next';

import { SolutionPage } from '@/components/marketing/solution-page';
import { solutions } from '@/data/solutions';

const solution = solutions.find((item) => item.slug === 'saas-portals')!;

export const metadata: Metadata = {
	title: 'SaaS Portals',
	description:
		'Luxa builds SaaS portal platforms for founders — auth, billing, customer dashboards, admin consoles, and API integrations engineered from MVP to scale.',
};

export default function SaaSPortalsPage() {
	return <SolutionPage solution={solution} />;
}
