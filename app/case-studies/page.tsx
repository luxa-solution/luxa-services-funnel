import type { Metadata } from 'next';

import { BookingCTA } from '@/components/marketing/booking-cta';
import { CaseStudyCard } from '@/components/marketing/case-study-card';
import { PageHeader } from '@/components/marketing/page-header';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { caseStudies } from '@/data/case-studies';
import { site } from '@/data/site';

export const metadata: Metadata = {
	title: 'Case Studies',
	description:
		'How teams replaced spreadsheets, template LMS tools, and prototype platforms with custom systems built by Luxa — told through qualitative outcomes.',
};

export default function CaseStudiesPage() {
	return (
		<>
			<PageHeader
				eyebrow='Proof of approach'
				title='What changed when the system matched the workflow.'
				description='Real engagement patterns and qualitative outcomes — no invented metrics, no inflated claims. Just what the problem was, what we built, and what it changed.'
				primaryCTA={site.primaryCTA}
			/>
			<SectionWrapper>
				<div className='grid gap-4 md:grid-cols-3'>
					{caseStudies.map((caseStudy) => (
						<CaseStudyCard
							key={caseStudy.slug}
							caseStudy={caseStudy}
						/>
					))}
				</div>
			</SectionWrapper>
			<SectionWrapper
				spacing='compact'
				className='pt-0'>
				<BookingCTA
					title='Facing a similar problem?'
					description="Book a Platform Audit and we'll map how your workflow could run on a system built for it."
					showSecondary={false}
				/>
			</SectionWrapper>
		</>
	);
}
