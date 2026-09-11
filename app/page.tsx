import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';

import { AuditForm } from '@/components/audit/audit-form';
import { enquiryCopy } from '@/data/audit';
import { CaseStudyPreview } from '@/components/marketing/case-study-preview';
import { HeroSection } from '@/components/marketing/hero-section';
import { SectionHeading } from '@/components/marketing/section-heading';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { Button } from '@/components/ui/button';
import { business, formatInvestmentAmount } from '@/data/business';
import { funnelCopy } from '@/data/funnel';
import {
	getIcpCategoryLabel,
	targetIcpCategories,
} from '@/data/icp-categories';
import { homeCopy } from '@/data/localized';
import { getLocalizedCaseStudies } from '@/data/localized-marketing';
import { site } from '@/data/site';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: {
		absolute: 'Luxa | Custom Business Systems Built Around Your Workflow',
	},
	description: site.description,
};

const featuredCaseStudySlugs = [
	'luxa-growth-sales-workspace',
	'rawdah-school-management-system',
];

export default async function HomePage() {
	const locale = await getServerLocale();
	const copy = homeCopy[locale];
	const funnel = funnelCopy[locale];
	const caseStudies = getLocalizedCaseStudies(locale).filter((caseStudy) =>
		featuredCaseStudySlugs.includes(caseStudy.slug),
	);
	const minimumInvestment = formatInvestmentAmount(
		business.investment.tiers.starter.minimumThousands,
	);
	const investmentDescription = funnel.home.investmentDescription.replace(
		'{amount}',
		minimumInvestment,
	);

	return (
		<>
			<HeroSection
				locale={locale}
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

			<SectionWrapper analyticsSection='selected_work'>
				<div className='flex flex-col gap-6 md:flex-row md:items-end md:justify-between'>
					<SectionHeading
						eyebrow={copy.selectedWork.eyebrow}
						title={copy.selectedWork.title}
						description={copy.selectedWork.description}
					/>
					<Link
						href='/case-studies'
						className='inline-flex w-fit shrink-0 items-center gap-1.5 rounded-md text-sm font-semibold text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50'
					>
						{funnel.home.viewAllWork}
						<ArrowRightIcon className='rtl-flip size-4' aria-hidden />
					</Link>
				</div>
				<div className='mt-12 grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12'>
					{caseStudies.map((caseStudy, index) => (
						<div
							key={caseStudy.slug}
							className={index === 1 ? 'lg:mt-24' : undefined}
						>
							<CaseStudyPreview
								caseStudy={caseStudy}
								locale={locale}
								index={index}
							/>
						</div>
					))}
				</div>
			</SectionWrapper>

			<SectionWrapper
				analyticsSection='investment'
				variant='tinted'
				spacing='compact'
			>
				<div className='grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(20rem,6fr)] lg:gap-20'>
					<div>
						<p className='text-xs font-semibold tracking-[0.14em] text-primary uppercase'>
							{funnel.home.fitEyebrow}
						</p>
						<h2 className='mt-3 max-w-2xl text-2xl font-semibold tracking-tight text-balance md:text-3xl'>
							{funnel.home.fitTitle}
						</h2>
						<p className='mt-4 max-w-2xl text-base leading-7 text-muted-foreground'>
							{funnel.home.fitDescription}
						</p>
						<div className='mt-8 border-t border-border/70 pt-5'>
							<p className='text-[10px] font-semibold tracking-[0.14em] text-muted-foreground uppercase'>
								{funnel.home.investmentLabel}
							</p>
							<p className='mt-2 max-w-lg text-sm leading-6 text-secondary-foreground'>
								{investmentDescription}
							</p>
							<Button
								variant='ghost'
								className='mt-3 h-10 px-0 text-primary hover:bg-transparent hover:text-primary/80'
								render={<Link href='/pricing' />}
							>
								{funnel.home.investmentCta}
								<ArrowRightIcon data-icon='inline-end' className='rtl-flip' />
							</Button>
						</div>
					</div>

					<ol className='divide-y divide-border/70 border-y border-border/70'>
						{funnel.home.fitPoints.map((point, index) => (
							<li
								key={point}
								className='grid grid-cols-[3rem_1fr] items-center gap-4 py-6 md:grid-cols-[4rem_1fr] md:py-8'
							>
								<span className='font-mono text-xs text-primary'>
									0{index + 1}
								</span>
								<span className='text-base leading-7 font-medium text-secondary-foreground md:text-lg'>
									{point}
								</span>
							</li>
						))}
					</ol>
				</div>
			</SectionWrapper>

			<SectionWrapper analyticsSection='ideal_fit' spacing='compact'>
				<div className='grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20'>
					<SectionHeading
						eyebrow={funnel.home.icpEyebrow}
						title={funnel.home.icpTitle}
						description={funnel.home.icpDescription}
					/>
					<ol className='grid border-t border-border/70 sm:grid-cols-2'>
						{targetIcpCategories.map((category, index) => (
							<li
								key={category.value}
								className='grid min-h-16 grid-cols-[2.5rem_1fr] items-center border-b border-border/70 py-3 sm:odd:border-e sm:odd:pe-5 sm:even:ps-5'
							>
								<span className='font-mono text-[10px] text-primary'>
									{String(index + 1).padStart(2, '0')}
								</span>
								<span className='text-sm font-medium text-secondary-foreground'>
									{getIcpCategoryLabel(category.value, locale)}
								</span>
							</li>
						))}
					</ol>
				</div>
			</SectionWrapper>

			<SectionWrapper
				id='audit-cta'
				analyticsSection='platform_audit'
				spacing='compact'
			>
				<div className='grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20'>
					<SectionHeading
						eyebrow={enquiryCopy[locale].eyebrow}
						title={enquiryCopy[locale].title}
						description={enquiryCopy[locale].description}
					/>
					<AuditForm compact />
				</div>
			</SectionWrapper>
		</>
	);
}
