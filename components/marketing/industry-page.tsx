import { StructuredData } from '@/components/marketing/structured-data';
import { breadcrumbSchema } from '@/lib/seo';
import { BookingCTA } from '@/components/marketing/booking-cta';
import { CaseStudyCard } from '@/components/marketing/case-study-card';
import { DashboardMockupFrame } from '@/components/marketing/dashboard-mockup-frame';
import { FeatureGrid } from '@/components/marketing/feature-grid';
import { PageHeader } from '@/components/marketing/page-header';
import { SectionHeading } from '@/components/marketing/section-heading';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { SolutionCard } from '@/components/marketing/solution-card';
import { WorkflowPreview } from '@/components/marketing/workflow-preview';
import { localizedSite, marketingCopy } from '@/data/localized';
import {
	getLocalizedCaseStudies,
	getLocalizedSolutions,
} from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';
import type { Industry } from '@/types/marketing';

type IndustryPageProps = {
	industry: Industry;
};

export async function IndustryPage({ industry }: IndustryPageProps) {
	const locale = await getServerLocale();
	const solutions = getLocalizedSolutions(locale);
	const caseStudies = getLocalizedCaseStudies(locale);
	const copy = marketingCopy[locale];
	const cta = localizedSite[locale];
	const relatedSolutions = solutions.filter((solution) =>
		industry.solutionSlugs.includes(solution.slug),
	);
	const caseStudy = industry.caseStudySlug
		? caseStudies.find((item) => item.slug === industry.caseStudySlug)
		: undefined;
	const showOperationsMockup = industry.slug === 'business-operations';

	return (
		<>
			<StructuredData
				data={breadcrumbSchema([
					{ name: 'Luxa', path: '/' },
					{ name: industry.title, path: industry.href },
				])}
			/>
			{/* 1. Industry hero */}
			<PageHeader
				eyebrow={industry.hero.eyebrow}
				title={industry.hero.title}
				description={industry.hero.description}
				primaryCTA={cta.primaryCTA}
				secondaryCTA={cta.secondaryCTA}
			/>

			{/* 2. Industry pains */}
			<SectionWrapper>
				<SectionHeading
					eyebrow={copy.industryPage.patternEyebrow}
					title={copy.industryPage.patternTitle}
				/>
				<div className='mt-12'>
					<FeatureGrid features={industry.pains} columns={2} />
				</div>
			</SectionWrapper>

			{/* 3. Relevant solutions */}
			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow={copy.industryPage.solutionsEyebrow}
					title={copy.industryPage.solutionsTitle}
				/>
				<div className='mt-12 grid gap-4 md:grid-cols-2'>
					{relatedSolutions.map((solution) => (
						<SolutionCard
							key={solution.slug}
							solution={solution}
							locale={locale}
						/>
					))}
				</div>
			</SectionWrapper>

			{/* 4. Common modules */}
			<SectionWrapper spacing='compact'>
				<SectionHeading
					eyebrow={copy.industryPage.modulesEyebrow}
					title={copy.industryPage.modulesTitle}
				/>
				<ul className='mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
					{industry.modules.map((module) => (
						<li
							key={module}
							className='flex items-start gap-3 rounded-none border border-border/70 bg-card/60 px-4 py-3 text-sm leading-6 text-secondary-foreground'
						>
							<span
								aria-hidden
								className='mt-2 size-1.5 shrink-0 rounded-none bg-primary'
							/>
							{module}
						</li>
					))}
				</ul>
			</SectionWrapper>

			{/* 5. Example workflow */}
			<SectionWrapper variant='glow' spacing='compact'>
				{showOperationsMockup ? (
					<div className='grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]'>
						<div className='space-y-5'>
							<SectionHeading
								eyebrow={copy.industryPage.operatingEyebrow}
								title={copy.industryPage.operatingTitle}
								description={copy.industryPage.operatingDescription}
							/>
							<WorkflowPreview
								title={industry.workflow.title}
								steps={industry.workflow.steps}
							/>
						</div>
						<DashboardMockupFrame
							className='mx-auto w-full max-w-xl lg:max-w-none'
							locale={locale}
						/>
					</div>
				) : (
					<WorkflowPreview
						title={industry.workflow.title}
						steps={industry.workflow.steps}
					/>
				)}
			</SectionWrapper>

			{/* 6. Case study preview */}
			{caseStudy ? (
				<SectionWrapper>
					<SectionHeading
						eyebrow={copy.industryPage.relatedEyebrow}
						title={copy.industryPage.relatedTitle}
					/>
					<div className='mt-10 grid gap-4 md:max-w-xl'>
						<CaseStudyCard caseStudy={caseStudy} locale={locale} />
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
