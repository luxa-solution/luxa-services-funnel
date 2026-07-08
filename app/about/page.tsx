import type { Metadata } from 'next';

import { BookingCTA } from '@/components/marketing/booking-cta';
import { FeatureGrid } from '@/components/marketing/feature-grid';
import { PageHeader } from '@/components/marketing/page-header';
import { ProcessTimeline } from '@/components/marketing/process-timeline';
import { SectionHeading } from '@/components/marketing/section-heading';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { StackSecurityGrid } from '@/components/marketing/stack-security-grid';
import { aboutPageCopy, localizedSite } from '@/data/localized';
import { getLocalizedProcessSteps } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: 'About',
	description:
		'Luxa designs and builds custom business systems (dashboards, LMS platforms, internal tools, and SaaS portals) for teams that have outgrown generic software.',
};

export default async function AboutPage() {
	const locale = await getServerLocale();
	const copy = aboutPageCopy[locale];
	const cta = localizedSite[locale];
	const processSteps = getLocalizedProcessSteps(locale);

	return (
		<>
			<PageHeader
				eyebrow={copy.hero.eyebrow}
				title={copy.hero.title}
				description={copy.hero.description}
				primaryCTA={cta.primaryCTA}
				secondaryCTA={cta.secondaryCTA}
			/>

			<SectionWrapper>
				<SectionHeading
					eyebrow={copy.beliefsHeading.eyebrow}
					title={copy.beliefsHeading.title}
				/>
				<div className='mt-12'>
					<FeatureGrid
						features={copy.beliefs}
						columns={2}
					/>
				</div>
			</SectionWrapper>

			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow={copy.buildHeading.eyebrow}
					title={copy.buildHeading.title}
					description={copy.buildHeading.description}
				/>
				<div className='mt-12'>
					<FeatureGrid
						features={copy.whatWeBuild}
						columns={2}
					/>
				</div>
			</SectionWrapper>

			<SectionWrapper>
				<SectionHeading
					eyebrow={copy.processHeading.eyebrow}
					title={copy.processHeading.title}
					description={copy.processHeading.description}
				/>
				<div className='mt-12'>
					<ProcessTimeline
						steps={processSteps}
						locale={locale}
					/>
				</div>
			</SectionWrapper>

			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow={copy.standardsHeading.eyebrow}
					title={copy.standardsHeading.title}
					description={copy.standardsHeading.description}
				/>
				<div className='mt-12'>
					<StackSecurityGrid />
				</div>
			</SectionWrapper>

			<SectionWrapper spacing='compact'>
				<BookingCTA description={copy.bookingDescription} />
			</SectionWrapper>
		</>
	);
}
