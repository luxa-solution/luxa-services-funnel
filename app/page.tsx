import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';

import { BookingCTA } from '@/components/marketing/booking-cta';
import { CaseStudyFeature } from '@/components/marketing/case-study-feature';
import { CountUpNumber } from '@/components/marketing/count-up-number';
import { HeroSection } from '@/components/marketing/hero-section';
import { IndustryPathways } from '@/components/marketing/industry-pathways';
import { ProcessTimeline } from '@/components/marketing/process-timeline';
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
	title: 'Luxa | Operate with Clarity. Scale with Control.',
	description: site.description,
};

export default function HomePage() {
	return (
		<>
			<HeroSection
				eyebrow='Custom business systems'
				title={
					<>
						Operate with clarity. Scale with{' '}
						<em className='serif-accent text-primary'>control</em>.
					</>
				}
				description='Luxa designs dashboards, LMS platforms, and internal systems that bring workflows, reporting, users, and payments into one operating layer.'
			/>

			<SectionWrapper variant='glow-violet'>
				<SectionHeading
					eyebrow='Selected Work'
					title='Proof you can inspect.'
					description='Full product surfaces from real engagements: what the problem was, what Luxa built, and where the work now lives.'
				/>
				<div className='mt-12'>
					{caseStudies.map((caseStudy, index) => (
						<CaseStudyFeature
							key={caseStudy.slug}
							caseStudy={caseStudy}
							index={index}
						/>
					))}
				</div>
			</SectionWrapper>

			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow='What Luxa builds'
					title='Four platform types. One systems-first approach.'
					description='Every build starts from your workflow, roles, and data, not from a template.'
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

			<SectionWrapper>
				<SectionHeading
					eyebrow="Who it's for"
					title='One Luxa. Built for your vertical.'
					description='The same disciplined platform approach, applied to the workflows that define your industry.'
				/>
				<div className='mt-12'>
					<IndustryPathways industries={industries} />
				</div>
			</SectionWrapper>

			<SectionWrapper variant='glow'>
				<SectionHeading
					eyebrow='How we work'
					title='A controlled process, from audit to launch.'
					description='Diagnosis before development. Each phase produces a deliverable you can evaluate before the next begins.'
				/>
				<div className='mt-12'>
					<ProcessTimeline steps={processSteps} />
				</div>
			</SectionWrapper>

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
								<dd className='flex items-baseline gap-1.5 text-foreground'>
									<span className='serif-accent text-sm text-muted-foreground'>
										from
									</span>
									<span className='font-serif text-3xl italic tabular-nums text-foreground'>
										<CountUpNumber
											value={8}
											prefix='$'
											suffix='k'
											aria-label='From $8k'
										/>
									</span>
								</dd>
							</div>
							<div className='flex items-baseline justify-between gap-4 py-3.5'>
								<dt className='text-sm font-medium text-secondary-foreground'>
									Focused Platform
								</dt>
								<dd className='flex items-baseline gap-1.5 text-foreground'>
									<span className='serif-accent text-sm text-muted-foreground'>
										from
									</span>
									<span className='font-serif text-3xl italic tabular-nums text-foreground'>
										<CountUpNumber
											value={15}
											prefix='$'
											suffix='k'
											aria-label='From $15k'
										/>
									</span>
								</dd>
							</div>
							<div className='flex items-baseline justify-between gap-4 py-3.5 last:pb-0'>
								<dt className='text-sm font-medium text-secondary-foreground'>
									Expanded Platform
								</dt>
								<dd className='flex items-baseline gap-1.5 text-foreground'>
									<span className='serif-accent text-sm text-muted-foreground'>
										from
									</span>
									<span className='font-serif text-3xl italic tabular-nums text-foreground'>
										<CountUpNumber
											value={35}
											prefix='$'
											suffix='k'
											aria-label='From $35k'
										/>
									</span>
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

			<SectionWrapper spacing='compact'>
				<BookingCTA />
			</SectionWrapper>
		</>
	);
}
