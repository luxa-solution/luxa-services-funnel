import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';

import { BookingCTA } from '@/components/marketing/booking-cta';
import { CaseStudyCard } from '@/components/marketing/case-study-card';
import { ConversionPanel } from '@/components/marketing/conversion-panel';
import { HeroSection } from '@/components/marketing/hero-section';
import { IndustryCard } from '@/components/marketing/industry-card';
import { ProcessTimeline } from '@/components/marketing/process-timeline';
import { ProductShowcase } from '@/components/marketing/product-showcase';
import { SectionHeading } from '@/components/marketing/section-heading';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { SolutionCard } from '@/components/marketing/solution-card';
import { Button } from '@/components/ui/button';
import { caseStudies } from '@/data/case-studies';
import { industries } from '@/data/industries';
import { processSteps } from '@/data/process';
import { site } from '@/data/site';
import { solutions } from '@/data/solutions';

export const metadata: Metadata = {
	title: 'Luxa | Bespoke Business Systems, Shaped for Control',
	description: site.description,
};

const problems = [
	{
		number: '01',
		title: 'Operations run on spreadsheets',
		description:
			'The real system of record is a shared file only a few people know how to maintain. Every handoff is manual, and every mistake is invisible until it costs something.',
	},
	{
		number: '02',
		title: 'Nobody can see the whole operation',
		description:
			'Customers, staff, payments, and work status live in separate tools. Status questions mean asking someone and waiting — reporting means hours of manual assembly.',
	},
	{
		number: '03',
		title: 'The tools dictate the workflow',
		description:
			"Off-the-shelf software forces your process into someone else's structure. The real work happens around the tool, in chat threads and inboxes you still pay to avoid.",
	},
];

export default function HomePage() {
	return (
		<>
			{/* 1. Hero */}
			<HeroSection
				eyebrow='Custom business systems'
				title={
					<>
						Bespoke systems, shaped for{' '}
						<em className='serif-accent text-primary'>control</em>.
					</>
				}
				description='Luxa designs custom LMS platforms, operations dashboards, and internal business systems that connect your workflows, reporting, users, and payments into one controlled operating layer.'
			/>

			{/* 2. Immediate conversion panel */}
			<ConversionPanel />

			{/* 3. Problem framing — editorial, not cards */}
			<SectionWrapper>
				<div className='grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16'>
					<SectionHeading
						eyebrow='The operational problem'
						title="You didn't hire your team to babysit spreadsheets."
						description='Most businesses don&rsquo;t have a software problem — they have a visibility problem. Three patterns show up before every build.'
					/>
					<div className='divide-y divide-border/60'>
						{problems.map((problem) => (
							<div
								key={problem.number}
								className='group flex gap-6 py-6 first:pt-0 last:pb-0'>
								<span
									aria-hidden
									className='font-mono text-sm font-semibold text-primary/70 transition-colors group-hover:text-primary'>
									{problem.number}
								</span>
								<div>
									<h3 className='text-base font-semibold tracking-tight'>
										{problem.title}
									</h3>
									<p className='mt-2 text-sm leading-6 text-muted-foreground'>
										{problem.description}
									</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</SectionWrapper>

			{/* 4. Solutions */}
			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow='What Luxa builds'
					title='Four platform types. One systems-first approach.'
					description='Every build starts from your workflow, roles, and data — not from a template.'
				/>
				<div className='mt-12 grid gap-4 md:grid-cols-2'>
					{solutions.map((solution) => (
						<SolutionCard
							key={solution.slug}
							solution={solution}
						/>
					))}
				</div>
			</SectionWrapper>

			{/* 5. Product showcase — real work */}
			<SectionWrapper variant='glow-violet'>
				<SectionHeading
					eyebrow='Built by Luxa'
					title='Real systems, in production.'
					description='Not mockups — platforms and product surfaces running for real teams.'
				/>
				<ProductShowcase className='mt-12' />
			</SectionWrapper>

			{/* 6. Industries */}
			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow="Who it's for"
					title='One Luxa. Built for your vertical.'
					description='The same disciplined platform approach, applied to the workflows that define your industry.'
				/>
				<div className='mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
					{industries.map((industry) => (
						<IndustryCard
							key={industry.slug}
							industry={industry}
						/>
					))}
				</div>
			</SectionWrapper>

			{/* 7. Process */}
			<SectionWrapper>
				<SectionHeading
					eyebrow='How we work'
					title='A controlled process, from audit to launch.'
					description='Diagnosis before development. Each phase produces a deliverable you can evaluate before the next begins.'
				/>
				<div className='mt-12'>
					<ProcessTimeline steps={processSteps} />
				</div>
			</SectionWrapper>

			{/* 8. Selected Work preview */}
			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow='Selected Work'
					title='Recent platform proof.'
					description='Qualitative outcomes from real engagements: no inflated metrics, just what changed.'
				/>
				<div className='mt-12 grid gap-4 md:grid-cols-3'>
					{caseStudies.map((caseStudy) => (
						<CaseStudyCard
							key={caseStudy.slug}
							caseStudy={caseStudy}
						/>
					))}
				</div>
			</SectionWrapper>

			{/* 9. Investment guidance — compact band, details live on /pricing */}
			<SectionWrapper variant='glow-teal'>
				<div className='grid items-start gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16'>
					<SectionHeading
						eyebrow='Investment guidance'
						title='Ranges, not packages.'
						description='Custom platforms depend on scope. The Platform Audit turns these ranges into a concrete number for your build.'
					/>
					<div className='surface-premium rounded-2xl p-6 md:p-7'>
						<dl className='divide-y divide-border/60'>
							<div className='flex items-baseline justify-between gap-4 py-3.5 first:pt-0'>
								<dt className='text-sm font-medium text-secondary-foreground'>
									Starter Build
								</dt>
								<dd className='font-mono text-sm font-semibold text-foreground'>
									From $8k
								</dd>
							</div>
							<div className='flex items-baseline justify-between gap-4 py-3.5'>
								<dt className='text-sm font-medium text-secondary-foreground'>
									Focused Platform
								</dt>
								<dd className='font-mono text-sm font-semibold text-foreground'>
									From $15k
								</dd>
							</div>
							<div className='flex items-baseline justify-between gap-4 py-3.5 last:pb-0'>
								<dt className='text-sm font-medium text-secondary-foreground'>
									Expanded Platform
								</dt>
								<dd className='font-mono text-sm font-semibold text-foreground'>
									From $35k
								</dd>
							</div>
						</dl>
						<Button
							variant='outline'
							className='mt-6 h-10 w-full sm:w-auto'
							render={<Link href='/pricing' />}>
							See what shapes the range
							<ArrowRightIcon data-icon='inline-end' />
						</Button>
					</div>
				</div>
			</SectionWrapper>

			{/* 10. Final CTA */}
			<SectionWrapper spacing='compact'>
				<BookingCTA />
			</SectionWrapper>
		</>
	);
}
