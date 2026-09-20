import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
	ArrowRightIcon,
	GraduationCapIcon,
	ChartNoAxesCombinedIcon,
	WorkflowIcon,
	PanelsTopLeftIcon,
} from 'lucide-react';
import { HeroSection } from '@/components/marketing/hero-section';
import { SectionHeading } from '@/components/marketing/section-heading';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { BookingCTA } from '@/components/marketing/booking-cta';
import {
	Accordion,
	AccordionItem,
	AccordionTrigger,
	AccordionContent,
} from '@/components/ui/accordion';
import { Card } from '@/components/ui/card';
import { homepageCopy } from '@/data/homepage';
import { fullBuildRange } from '@/data/business';
import { buyerJourney } from '@/data/buyer-journey';
import { AuditScope } from '@/components/marketing/audit-scope';
import { ProjectStartingPoint } from '@/components/marketing/project-starting-point';
import { EngagementJourney } from '@/components/marketing/engagement-journey';
import { localizedSite } from '@/data/localized';
import {
	getLocalizedCaseStudies,
	getLocalizedSolutions,
} from '@/data/localized-marketing';
import { site } from '@/data/site';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: { absolute: 'Luxa | Software Architecture, Design & Development in Nigeria' },
	description: site.description,
};
const solutionIcons = [
	GraduationCapIcon,
	ChartNoAxesCombinedIcon,
	WorkflowIcon,
	PanelsTopLeftIcon,
];

export default async function HomePage() {
	const locale = await getServerLocale();
	const copy = homepageCopy[locale];
	const labels = localizedSite[locale];
	const cases = getLocalizedCaseStudies(locale).filter((study) =>
		['luxa-growth-sales-workspace', 'rawdah-school-management-system'].includes(
			study.slug,
		),
	);
	const solutions = getLocalizedSolutions(locale);
	const journey = buyerJourney[locale];
	return (
		<>
			<HeroSection locale={locale} />
			<SectionWrapper reveal={false} analyticsSection='selected_work'>
				<div className='flex flex-wrap items-end justify-between gap-6'>
					<SectionHeading
						eyebrow={copy.proofEyebrow}
						title={copy.proofTitle}
						description={copy.proofDescription}
					/>
					<Link
						href='/case-studies'
						className='inline-flex min-h-11 items-center gap-2 rounded-none text-sm font-semibold text-brand-readable outline-none focus-visible:ring-3 focus-visible:ring-ring/50'
					>
						{labels.secondaryCTA.label}
						<ArrowRightIcon className='size-4 rtl-flip' aria-hidden />
					</Link>
				</div>
				<div className='mt-10 grid gap-7 md:grid-cols-2'>
					{cases.map((study) => (
						<article key={study.slug} className='group min-w-0'>
							<Link
								href={study.href}
								className='block rounded-none outline-none focus-visible:ring-3 focus-visible:ring-ring/50'
							>
								<div className='relative aspect-[16/10] overflow-hidden rounded-none border border-border bg-card p-5 sm:p-7'>
									<Image
										src={study.image.src}
										alt={study.image.alt}
										fill
										sizes='(max-width: 768px) 100vw, 50vw'
										className='object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.025]'
									/>
								</div>
								<div className='px-1 pt-5'>
									<p className='mb-3 text-sm text-muted-foreground'>{study.slug === 'luxa-growth-sales-workspace' ? journey.internalLabel : journey.proofLabel}</p>
									<p className='text-[11px] font-semibold tracking-[0.12em] text-brand-readable uppercase'>
										{study.projectType}
									</p>
									<h3 className='mt-2 text-xl font-semibold tracking-tight sm:text-2xl'>
										{study.title}
									</h3>
									<p className='mt-3 max-w-xl text-sm leading-6 text-muted-foreground'>
										{study.summary}
									</p>
									<span className='mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold'>
										{labels.secondaryCTA.label}
										<ArrowRightIcon className='size-4 rtl-flip' aria-hidden />
									</span>
								</div>
							</Link>
						</article>
					))}
				</div>
			</SectionWrapper>
			<SectionWrapper reveal={false} variant='tinted' id='starting-point'>
				<SectionHeading eyebrow={journey.startEyebrow} title={journey.startTitle} description={journey.startDescription} />
				<ProjectStartingPoint locale={locale} />
			</SectionWrapper>
			<SectionWrapper reveal={false}>
				<SectionHeading
					eyebrow={copy.solutionsEyebrow}
					title={copy.solutionsTitle}
					description={copy.solutionsDescription}
				/>
				<div className='mt-10 grid gap-4 sm:grid-cols-2'>
					{solutions.map((solution, index) => {
						const Icon = solutionIcons[index] ?? WorkflowIcon;
						return (
							<Card
								key={solution.slug}
								className='group min-w-0 rounded-none border border-border bg-background p-6 shadow-none ring-0 sm:p-8'
							>
								<div className='mb-4 flex items-center justify-between'>
									<span className='flex size-11 items-center justify-center rounded-none border border-primary/20 bg-primary/10 text-brand-readable'>
										<Icon className='size-5' aria-hidden />
									</span>
									<span className='text-xs font-medium text-muted-foreground'>
										{solution.shortTitle}
									</span>
								</div>
								<h3 className='text-xl leading-snug font-semibold tracking-tight sm:text-2xl'>
									{copy.outcomes[index]}
								</h3>
								<p className='mt-1 text-sm leading-7 text-muted-foreground'>
									{solution.summary}
								</p>
								<Link
									href={solution.href}
									className='mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-none text-sm font-semibold text-brand-readable outline-none focus-visible:ring-3 focus-visible:ring-ring/50'
								>
									{copy.explore}
									<ArrowRightIcon className='size-4 rtl-flip' aria-hidden />
								</Link>
							</Card>
						);
					})}
				</div>
			</SectionWrapper>
			<SectionWrapper reveal={false}>
				<AuditScope locale={locale} />
			</SectionWrapper>
			<SectionWrapper reveal={false} variant='tinted' id='how-we-work'>
				<EngagementJourney locale={locale} />
			</SectionWrapper>
			<SectionWrapper
				reveal={false}
				analyticsSection='ideal_fit'
				spacing='compact'
			>
				<div className='grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-16'>
					<SectionHeading
						eyebrow={copy.fitEyebrow}
						title={copy.fitTitle}
						description={copy.fitDescription}
					/>
					<div>
						<h3 className='vh-card-title'>{journey.assuranceTitle}</h3>
						<ul className='mt-6 grid gap-6 sm:grid-cols-2'>
							{journey.assurances.map((item) => (
								<li key={item.title}>
									<h4 className='text-base font-semibold'>{item.title}</h4>
									<p className='mt-2 text-sm leading-7 text-muted-foreground'>{item.description}</p>
								</li>
							))}
						</ul>
					</div>
				</div>
			</SectionWrapper>
			<SectionWrapper reveal={false} analyticsSection='investment'>
				<div className='grid gap-12 lg:grid-cols-2 lg:gap-20'>
					<div>
						<SectionHeading
							eyebrow={copy.investmentEyebrow}
							title={copy.investmentTitle}
							description={copy.investmentDescription.replace(
								'{amount}',
								fullBuildRange,
							)}
						/>
						<Link
							href='/pricing'
							className='mt-6 inline-flex min-h-11 items-center gap-2 rounded-none text-sm font-semibold text-brand-readable outline-none focus-visible:ring-3 focus-visible:ring-ring/50'
						>
							{copy.pricingLink}
							<ArrowRightIcon className='size-4 rtl-flip' aria-hidden />
						</Link>
					</div>
					<div>
						<h2 className='mb-3 text-lg font-semibold'>{copy.faqTitle}</h2>
						<Accordion>
							{copy.faqs.map((faq, index) => (
								<AccordionItem key={faq.question} value={index}>
									<AccordionTrigger className='min-h-16 gap-4 py-5 text-base'>
										{faq.question}
									</AccordionTrigger>
									<AccordionContent className='pb-5 text-sm leading-7 text-muted-foreground'>
										{faq.answer}
									</AccordionContent>
								</AccordionItem>
							))}
						</Accordion>
					</div>
				</div>
			</SectionWrapper>
			<SectionWrapper reveal={false} id='audit-cta' spacing='compact'>
				<BookingCTA
					title={copy.closingTitle}
					description={copy.closingDescription}
					secondaryHref='#hero-audit'
				/>
			</SectionWrapper>
		</>
	);
}
