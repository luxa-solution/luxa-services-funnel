import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRightIcon, CheckIcon } from 'lucide-react';

import { BookingCTA } from '@/components/marketing/booking-cta';
import { CaseStudyPreview } from '@/components/marketing/case-study-preview';
import { HeroSection } from '@/components/marketing/hero-section';
import { SectionHeading } from '@/components/marketing/section-heading';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { Button } from '@/components/ui/button';
import { business, formatInvestmentAmount } from '@/data/business';
import { funnelCopy } from '@/data/funnel';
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
	'restock-platform-admin-console',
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
	const investmentDescription =
		funnel.home.investmentDescription.replace('{amount}', minimumInvestment);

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

			<SectionWrapper>
				<div className='flex flex-col gap-6 md:flex-row md:items-end md:justify-between'>
					<SectionHeading
						eyebrow={copy.selectedWork.eyebrow}
						title={copy.selectedWork.title}
						description={copy.selectedWork.description}
					/>
					<Link
						href='/case-studies'
						className='inline-flex w-fit shrink-0 items-center gap-1.5 rounded-md text-sm font-semibold text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50'>
						{funnel.home.viewAllWork}
						<ArrowRightIcon
							className='rtl-flip size-4'
							aria-hidden
						/>
					</Link>
				</div>
				<div className='mt-10 grid gap-8 md:grid-cols-2 md:gap-6'>
					{caseStudies.map((caseStudy) => (
						<CaseStudyPreview
							key={caseStudy.slug}
							caseStudy={caseStudy}
							locale={locale}
						/>
					))}
				</div>
			</SectionWrapper>

			<SectionWrapper
				variant='tinted'
				spacing='compact'>
				<div className='grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(18rem,4fr)] lg:gap-20'>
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
						<ul className='mt-6 grid gap-3 sm:grid-cols-3'>
							{funnel.home.fitPoints.map((point) => (
								<li
									key={point}
									className='flex items-start gap-2.5 text-sm leading-6 text-secondary-foreground'>
									<CheckIcon
										className='mt-1 size-4 shrink-0 text-accent-teal'
										aria-hidden
									/>
									{point}
								</li>
							))}
						</ul>
					</div>

					<aside className='border-s border-border/70 ps-6 md:ps-8'>
						<p className='text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase'>
							{funnel.home.investmentLabel}
						</p>
						<p className='mt-3 text-sm leading-6 text-secondary-foreground'>
							{investmentDescription}
						</p>
						<Button
							variant='ghost'
							className='mt-4 h-10 px-0 text-primary hover:bg-transparent hover:text-primary/80'
							render={<Link href='/pricing' />}>
							{funnel.home.investmentCta}
							<ArrowRightIcon
								data-icon='inline-end'
								className='rtl-flip'
							/>
						</Button>
					</aside>
				</div>
			</SectionWrapper>

			<SectionWrapper spacing='compact'>
				<BookingCTA />
			</SectionWrapper>
		</>
	);
}
