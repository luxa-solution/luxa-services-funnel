import type { Metadata } from 'next';

import { IndustryPage } from '@/components/marketing/industry-page';
import { industries } from '@/data/industries';

const industry = industries.find((item) => item.slug === 'saas-founders')!;

export const metadata: Metadata = {
	title: 'Luxa for SaaS Founders',
	description:
		'Portal and platform builds for SaaS founders — auth, billing, customer dashboards, and admin consoles engineered from validated MVP to scalable platform.',
};

export default function SaaSFoundersIndustryPage() {
	return <IndustryPage industry={industry} />;
}
