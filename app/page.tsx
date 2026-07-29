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
import { business, formatInvestmentAmount } from '@/data/business';
import { homeCopy } from '@/data/localized';
import {
	getLocalizedCaseStudies,
	getLocalizedIndustries,
	getLocalizedProcessSteps,
	getLocalizedSolutions,
} from '@/data/localized-marketing';
import { site } from '@/data/site';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: {
		absolute: 'Luxa | Custom Dashboards, LMS & Internal Systems',
	},
	description: site.description,
};

export default async function HomePage() {
	const locale = await getServerLocale();
	const copy = homeCopy[locale];
	const caseStudies = getLocalizedCaseStudies(locale);
	const industries = getLocalizedIndustries(locale);
	const processSteps = getLocalizedProcessSteps(locale);
	const solutions = getLocalizedSolutions(locale);
	const fromLabel = locale === 'ar' ? 'من' : 'From';
	const starterMinimum = business.investment.tiers.starter.minimumThousands;
	const focusedMinimum = business.investment.tiers.focused.minimumThousands;
	const expandedMinimum = business.investment.tiers.expanded.minimumThousands;

	return (
		<>
			<HeroSection
				eyebrow={copy.hero.eyebrow}
				title={
					<>
						{copy.hero.titleStart}{' '}
						<em className='serif-accent text-primary'>
							{copy.hero.titleAccent}
						</em>
						{copy.hero.titleEnd}
					</>
				}
				description={copy.hero.description}
			/>

			<SectionWrapper variant='glow-accent'>
				<SectionHeading
					eyebrow={copy.selectedWork.eyebrow}
					title={copy.selectedWork.title}
					description={copy.selectedWork.description}
				/>
				<div className='mt-12'>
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

			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow={copy.builds.eyebrow}
					title={copy.builds.title}
					description={copy.builds.description}
				/>
				<div className='mt-12 grid gap-4 md:grid-cols-2'>
					{solutions.map((solution) => (
						<SolutionCard
							key={solution.slug}
							solution={solution}
							locale={locale}
						/>
					))}
				</div>
			</SectionWrapper>

			<SectionWrapper>
				<SectionHeading
					eyebrow={copy.verticals.eyebrow}
					title={copy.verticals.title}
					description={copy.verticals.description}
				/>
				<div className='mt-12'>
					<IndustryPathways
						industries={industries}
						locale={locale}
					/>
				</div>
			</SectionWrapper>

			<SectionWrapper variant='glow'>
				<SectionHeading
					eyebrow={copy.process.eyebrow}
					title={copy.process.title}
					description={copy.process.description}
				/>
				<div className='mt-12'>
					<ProcessTimeline
						steps={processSteps}
						locale={locale}
					/>
				</div>
			</SectionWrapper>

			<SectionWrapper variant='glow-teal'>
				<div className='grid items-start gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16'>
					<SectionHeading
						eyebrow={copy.investment.eyebrow}
						title={copy.investment.title}
						description={copy.investment.description}
					/>
					<div className='surface-premium rounded-2xl p-6 md:p-7'>
						<dl className='divide-y divide-border/60'>
							<div className='flex items-baseline justify-between gap-4 py-3.5 first:pt-0'>
								<dt className='text-sm font-medium text-secondary-foreground'>
									{copy.investment.starter}
								</dt>
								<dd className='flex items-baseline gap-1.5 text-foreground'>
									<span className='serif-accent text-sm text-muted-foreground'>
										{copy.investment.from}
									</span>
									<span className='font-serif text-3xl italic tabular-nums text-foreground'>
										<CountUpNumber
											value={starterMinimum}
											prefix={business.investment.currencySymbol}
											suffix={business.investment.thousandsSuffix}
											aria-label={`${fromLabel} ${formatInvestmentAmount(starterMinimum)}`}
										/>
									</span>
								</dd>
							</div>
							<div className='flex items-baseline justify-between gap-4 py-3.5'>
								<dt className='text-sm font-medium text-secondary-foreground'>
									{copy.investment.focused}
								</dt>
								<dd className='flex items-baseline gap-1.5 text-foreground'>
									<span className='serif-accent text-sm text-muted-foreground'>
										{copy.investment.from}
									</span>
									<span className='font-serif text-3xl italic tabular-nums text-foreground'>
										<CountUpNumber
											value={focusedMinimum}
											prefix={business.investment.currencySymbol}
											suffix={business.investment.thousandsSuffix}
											aria-label={`${fromLabel} ${formatInvestmentAmount(focusedMinimum)}`}
										/>
									</span>
								</dd>
							</div>
							<div className='flex items-baseline justify-between gap-4 py-3.5 last:pb-0'>
								<dt className='text-sm font-medium text-secondary-foreground'>
									{copy.investment.expanded}
								</dt>
								<dd className='flex items-baseline gap-1.5 text-foreground'>
									<span className='serif-accent text-sm text-muted-foreground'>
										{copy.investment.from}
									</span>
									<span className='font-serif text-3xl italic tabular-nums text-foreground'>
										<CountUpNumber
											value={expandedMinimum}
											prefix={business.investment.currencySymbol}
											suffix={`${business.investment.thousandsSuffix}+`}
											aria-label={`${fromLabel} ${formatInvestmentAmount(expandedMinimum)}+`}
										/>
									</span>
								</dd>
							</div>
						</dl>
						<Button
							variant='outline'
							className='mt-6 h-10 w-full sm:w-auto'
							render={<Link href='/pricing' />}>
							{copy.investment.cta}
							<ArrowRightIcon
								data-icon='inline-end'
								className='rtl-flip'
							/>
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
