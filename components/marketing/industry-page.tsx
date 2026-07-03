import { BookingCTA } from '@/components/marketing/booking-cta';
import { CaseStudyCard } from '@/components/marketing/case-study-card';
import { FeatureGrid } from '@/components/marketing/feature-grid';
import { PageHeader } from '@/components/marketing/page-header';
import { SectionHeading } from '@/components/marketing/section-heading';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { SolutionCard } from '@/components/marketing/solution-card';
import { WorkflowPreview } from '@/components/marketing/workflow-preview';
import { caseStudies } from '@/data/case-studies';
import { site } from '@/data/site';
import { solutions } from '@/data/solutions';
import type { Industry } from '@/types/marketing';

type IndustryPageProps = {
	industry: Industry;
};

export function IndustryPage({ industry }: IndustryPageProps) {
	const relatedSolutions = solutions.filter((solution) =>
		industry.solutionSlugs.includes(solution.slug),
	);
	const caseStudy = industry.caseStudySlug
		? caseStudies.find((item) => item.slug === industry.caseStudySlug)
		: undefined;

	return (
		<>
			{/* 1. Industry hero */}
			<PageHeader
				eyebrow={industry.hero.eyebrow}
				title={industry.hero.title}
				description={industry.hero.description}
				primaryCTA={site.primaryCTA}
				secondaryCTA={site.secondaryCTA}
			/>

			{/* 2. Industry pains */}
			<SectionWrapper>
				<SectionHeading
					eyebrow='The pattern we see'
					title='Where the workflow breaks down.'
				/>
				<div className='mt-12'>
					<FeatureGrid
						features={industry.pains}
						columns={2}
					/>
				</div>
			</SectionWrapper>

			{/* 3. Relevant solutions */}
			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow='Relevant Luxa solutions'
					title='What we typically build here.'
				/>
				<div className='mt-12 grid gap-4 md:grid-cols-2'>
					{relatedSolutions.map((solution) => (
						<SolutionCard
							key={solution.slug}
							solution={solution}
						/>
					))}
				</div>
			</SectionWrapper>

			{/* 4. Common modules */}
			<SectionWrapper spacing='compact'>
				<SectionHeading
					eyebrow='Common modules'
					title='Frequently scoped together.'
				/>
				<ul className='mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
					{industry.modules.map((module) => (
						<li
							key={module}
							className='flex items-start gap-3 rounded-xl border border-border/70 bg-card/60 px-4 py-3 text-sm leading-6 text-secondary-foreground'>
							<span
								aria-hidden
								className='mt-2 size-1.5 shrink-0 rounded-full bg-primary'
							/>
							{module}
						</li>
					))}
				</ul>
			</SectionWrapper>

			{/* 5. Example workflow */}
			<SectionWrapper
				variant='glow'
				spacing='compact'>
				<WorkflowPreview
					title={industry.workflow.title}
					steps={industry.workflow.steps}
				/>
			</SectionWrapper>

			{/* 6. Case study preview */}
			{caseStudy ? (
				<SectionWrapper>
					<SectionHeading
						eyebrow='Related work'
						title='A comparable engagement.'
					/>
					<div className='mt-10 grid gap-4 md:max-w-xl'>
						<CaseStudyCard caseStudy={caseStudy} />
					</div>
				</SectionWrapper>
			) : null}

			{/* 7. CTA */}
			<SectionWrapper spacing='compact'>
				<BookingCTA description={industry.auditNote} />
			</SectionWrapper>
		</>
	);
}
