import { BookingCTA } from '@/components/marketing/booking-cta';
import { CaseStudyCard } from '@/components/marketing/case-study-card';
import { DashboardMockupFrame } from '@/components/marketing/dashboard-mockup-frame';
import { FeatureGrid } from '@/components/marketing/feature-grid';
import { LMSPreviewFrame } from '@/components/marketing/lms-preview-frame';
import { PageHeader } from '@/components/marketing/page-header';
import { ProcessTimeline } from '@/components/marketing/process-timeline';
import { SectionHeading } from '@/components/marketing/section-heading';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { PremiumSurface } from '@/components/marketing/surfaces';
import { WorkflowPreview } from '@/components/marketing/workflow-preview';
import { localizedSite, marketingCopy } from '@/data/localized';
import { getLocalizedCaseStudies, getLocalizedProcessSteps } from '@/data/localized-marketing';
import { buyerJourney } from '@/data/buyer-journey';
import { getServerLocale } from '@/lib/locale-server';
import type { Solution } from '@/types/marketing';

type SolutionPageProps = {
	solution: Solution;
};

export async function SolutionPage({ solution }: SolutionPageProps) {
	const locale = await getServerLocale();
	const copy = marketingCopy[locale];
	const cta = localizedSite[locale];
	const processSteps = getLocalizedProcessSteps(locale);
	const evidenceSlugs: Record<string, string> = {
		'custom-lms': 'rawdah-school-management-system',
		'business-dashboards': 'luxa-growth-sales-workspace',
		'internal-tools': 'luxa-growth-sales-workspace',
		'saas-portals': 'restock-platform-admin-console',
	};
	const evidence = getLocalizedCaseStudies(locale).find((study) => study.slug === evidenceSlugs[solution.slug]);
	const PreviewFrame =
		solution.slug === 'custom-lms' ? LMSPreviewFrame : DashboardMockupFrame;

	return (
		<>
			{/* 1. Hero */}
			<PageHeader
				eyebrow={solution.hero.eyebrow}
				title={solution.hero.title}
				description={solution.hero.description}
				primaryCTA={cta.primaryCTA}
				secondaryCTA={cta.secondaryCTA}
			/>
			{evidence && (
				<SectionWrapper reveal={false} className='grid items-start gap-8 lg:grid-cols-2 lg:gap-16'>
					<div>
						<SectionHeading
							eyebrow={buyerJourney[locale].proofLabel}
							title={locale === 'ar' ? 'شاهد كيف طبقنا هذا التفكير.' : 'See how this thinking becomes working software.'}
							description={evidence.problem}
						/>
						<p className='mt-6 text-sm leading-7 text-muted-foreground'>
							{locale === 'ar' ? 'هذا المشروع يوضح خبرة ذات صلة. نحدد احتياجات منصتك ونطاقها بشكل مستقل.' : 'This project demonstrates related experience. Your platform’s requirements and scope are defined separately.'}
						</p>
					</div>
					<CaseStudyCard caseStudy={evidence} locale={locale} />
				</SectionWrapper>
			)}

			{/* 2. Who it's for */}
			<SectionWrapper spacing='compact'>
				<SectionHeading
					eyebrow={copy.solutionPage.audienceEyebrow}
					title={copy.solutionPage.audienceTitle}
				/>
				<ul className='mt-8 grid gap-3 sm:grid-cols-2'>
					{solution.audience.map((item) => (
						<li
							key={item}
							className='flex items-start gap-3 rounded-none border border-border/70 bg-card/60 px-4 py-3 text-sm leading-6 text-secondary-foreground'>
							<span
								aria-hidden
								className='mt-2 size-1.5 shrink-0 rounded-none bg-primary'
							/>
							{item}
						</li>
					))}
				</ul>
			</SectionWrapper>

			{/* 3. Problems it solves */}
			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow={copy.solutionPage.problemsEyebrow}
					title={copy.solutionPage.problemsTitle}
				/>
				<div className='mt-12'>
					<FeatureGrid
						features={solution.problems}
						columns={2}
					/>
				</div>
			</SectionWrapper>

			{/* 4. Core modules */}
			<SectionWrapper>
				<SectionHeading
					eyebrow={copy.solutionPage.modulesEyebrow}
					title={copy.solutionPage.modulesTitle}
					description={copy.solutionPage.modulesDescription}
				/>
				<div className='mt-12'>
					<FeatureGrid features={solution.modules} />
				</div>
			</SectionWrapper>

			{/* 5. Example workflow + preview */}
			<SectionWrapper variant='glow'>
				<SectionHeading
					eyebrow={copy.solutionPage.practiceEyebrow}
					title={copy.solutionPage.practiceTitle}
					align='center'
				/>
				<div className='mt-12 grid items-start gap-6 lg:grid-cols-2'>
					<PreviewFrame locale={locale} />
					<WorkflowPreview
						title={solution.workflow.title}
						steps={solution.workflow.steps}
					/>
				</div>
			</SectionWrapper>

			{/* 6. Process */}
			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow={copy.solutionPage.processEyebrow}
					title={copy.solutionPage.processTitle}
				/>
				<div className='mt-12'>
					<ProcessTimeline
						steps={processSteps}
						locale={locale}
					/>
				</div>
			</SectionWrapper>

			{/* 7. Pricing guidance */}
			<SectionWrapper spacing='compact'>
				<PremiumSurface className='p-6 md:p-8'>
					<h2 className='text-lg font-semibold tracking-tight'>
						{copy.labels.investmentGuidance}
					</h2>
					<p className='mt-2 max-w-2xl text-sm leading-6 text-muted-foreground'>
						{solution.pricingNote}
					</p>
				</PremiumSurface>
			</SectionWrapper>

			{/* 8. CTA */}
			<SectionWrapper spacing='compact'>
				<BookingCTA description={solution.auditNote} />
			</SectionWrapper>
		</>
	);
}
