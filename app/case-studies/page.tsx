import type { Metadata } from 'next';

import { BookingCTA } from '@/components/marketing/booking-cta';
import { CaseStudyFeature } from '@/components/marketing/case-study-feature';
import { PageHeader } from '@/components/marketing/page-header';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { caseStudies } from '@/data/case-studies';
import { site } from '@/data/site';

export const metadata: Metadata = {
	title: 'Selected Work',
	description:
		'How teams replaced spreadsheets, template LMS tools, and prototype platforms with custom systems built by Luxa: told through qualitative outcomes.',
};

export default function CaseStudiesPage() {
	return (
		<>
			<PageHeader
				eyebrow='Selected Work'
				title='What changed when the system matched the workflow.'
				description='Real engagement patterns and qualitative outcomes: no invented metrics, no inflated claims. Just what the problem was, what we built, and what it changed.'
				primaryCTA={site.primaryCTA}
			/>
			<SectionWrapper>
				<div>
					{caseStudies.map((caseStudy, index) => (
						<CaseStudyFeature
							key={caseStudy.slug}
							caseStudy={caseStudy}
							index={index}
						/>
					))}
				</div>
			</SectionWrapper>
			<SectionWrapper
				spacing='compact'
				className='pt-0'>
				<BookingCTA
					title='Facing a similar problem?'
					description="Bring the workflow problem or build idea. We'll help you decide whether it needs a new build, a rebuild, or a deeper Platform Audit."
					showSecondary={false}
				/>
			</SectionWrapper>
		</>
	);
}
