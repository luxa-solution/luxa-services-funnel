import { BookingCTA } from '@/components/marketing/booking-cta';
import { DashboardMockupFrame } from '@/components/marketing/dashboard-mockup-frame';
import { FeatureGrid } from '@/components/marketing/feature-grid';
import { LMSPreviewFrame } from '@/components/marketing/lms-preview-frame';
import { PageHeader } from '@/components/marketing/page-header';
import { ProcessTimeline } from '@/components/marketing/process-timeline';
import { SectionHeading } from '@/components/marketing/section-heading';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { PremiumSurface } from '@/components/marketing/surfaces';
import { WorkflowPreview } from '@/components/marketing/workflow-preview';
import { processSteps } from '@/data/process';
import { site } from '@/data/site';
import type { Solution } from '@/types/marketing';

type SolutionPageProps = {
	solution: Solution;
};

export function SolutionPage({ solution }: SolutionPageProps) {
	const PreviewFrame =
		solution.slug === 'custom-lms' ? LMSPreviewFrame : DashboardMockupFrame;

	return (
		<>
			{/* 1. Hero */}
			<PageHeader
				eyebrow={solution.hero.eyebrow}
				title={solution.hero.title}
				description={solution.hero.description}
				primaryCTA={site.primaryCTA}
				secondaryCTA={site.secondaryCTA}
			/>

			{/* 2. Who it's for */}
			<SectionWrapper spacing='compact'>
				<SectionHeading
					eyebrow='Who this is for'
					title='Built for teams like yours.'
				/>
				<ul className='mt-8 grid gap-3 sm:grid-cols-2'>
					{solution.audience.map((item) => (
						<li
							key={item}
							className='flex items-start gap-3 rounded-xl border border-border/70 bg-card/60 px-4 py-3 text-sm leading-6 text-secondary-foreground'>
							<span
								aria-hidden
								className='mt-2 size-1.5 shrink-0 rounded-full bg-primary'
							/>
							{item}
						</li>
					))}
				</ul>
			</SectionWrapper>

			{/* 3. Problems it solves */}
			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow='Problems it solves'
					title='The pain this platform removes.'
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
					eyebrow='Core modules'
					title='What the platform typically includes.'
					description='Scope is defined in the audit — these are the modules most builds draw from.'
				/>
				<div className='mt-12'>
					<FeatureGrid features={solution.modules} />
				</div>
			</SectionWrapper>

			{/* 5. Example workflow + preview */}
			<SectionWrapper variant='glow'>
				<SectionHeading
					eyebrow='In practice'
					title='How the system runs day to day.'
					align='center'
				/>
				<div className='mt-12 grid items-start gap-6 lg:grid-cols-2'>
					<PreviewFrame />
					<WorkflowPreview
						title={solution.workflow.title}
						steps={solution.workflow.steps}
					/>
				</div>
			</SectionWrapper>

			{/* 6. Process */}
			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow='How we work'
					title='From audit to launch, in controlled phases.'
				/>
				<div className='mt-12'>
					<ProcessTimeline steps={processSteps} />
				</div>
			</SectionWrapper>

			{/* 7. Pricing guidance */}
			<SectionWrapper spacing='compact'>
				<PremiumSurface className='p-6 md:p-8'>
					<h2 className='text-lg font-semibold tracking-tight'>
						Investment guidance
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
