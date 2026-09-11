import type { Metadata } from 'next';

import { BookingCTA } from '@/components/marketing/booking-cta';
import { CaseStudyFeature } from '@/components/marketing/case-study-feature';
import { PageHeader } from '@/components/marketing/page-header';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { caseStudiesPageCopy, localizedSite } from '@/data/localized';
import { getLocalizedCaseStudies } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: 'Case Studies',
	description:
		'Explore Luxa projects for school administration, sales follow-up, and customer accounts, with screenshots and explanations of what we built.',
};

export default async function CaseStudiesPage() {
	const locale = await getServerLocale();
	const copy = caseStudiesPageCopy[locale];
	const cta = localizedSite[locale];
	const caseStudies = getLocalizedCaseStudies(locale);

	return (
		<>
			<PageHeader
				eyebrow={copy.hero.eyebrow}
				title={copy.hero.title}
				description={copy.hero.description}
				primaryCTA={cta.primaryCTA}
			/>
			<SectionWrapper>
				<div>
					{caseStudies.map((caseStudy, index) => (
						<CaseStudyFeature
							key={caseStudy.slug}
							caseStudy={caseStudy}
							index={index}
							locale={locale}
						/>
					))}
				</div>
			</SectionWrapper>
			<SectionWrapper
				spacing='compact'
				className='pt-0'>
				<BookingCTA
					title={copy.booking.title}
					description={copy.booking.description}
					showSecondary={false}
				/>
			</SectionWrapper>
		</>
	);
}
