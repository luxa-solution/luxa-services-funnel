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
import { Button } from '@/components/ui/button';
import {
	Accordion,
	AccordionItem,
	AccordionTrigger,
	AccordionContent,
} from '@/components/ui/accordion';
import { Card } from '@/components/ui/card';
import { homepageCopy } from '@/data/homepage';
import { business, formatInvestmentAmount } from '@/data/business';
import {
	getIcpCategoryLabel,
	targetIcpCategories,
} from '@/data/icp-categories';
import { localizedSite } from '@/data/localized';
import {
	getLocalizedCaseStudies,
	getLocalizedSolutions,
} from '@/data/localized-marketing';
import { site } from '@/data/site';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: { absolute: 'Luxa | Custom Software Built Around Your Workflow' },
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
	const minimumInvestment = formatInvestmentAmount(
		business.investment.tiers.starter.minimumThousands,
	);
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
						className='inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-brand-readable outline-none focus-visible:ring-3 focus-visible:ring-ring/50'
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
								className='block rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50'
							>
								<div className='relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-card p-5 sm:p-7'>
									<Image
										src={study.image.src}
										alt={study.image.alt}
										fill
										sizes='(max-width: 768px) 100vw, 50vw'
										className='object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.025]'
									/>
								</div>
								<div className='px-1 pt-5'>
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
			<SectionWrapper reveal={false} variant='tinted'>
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
								className='group min-w-0 rounded-2xl border border-border bg-background p-6 shadow-none ring-0 sm:p-8'
							>
								<div className='mb-4 flex items-center justify-between'>
									<span className='flex size-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-brand-readable'>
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
									href={`/solutions#${solution.slug}`}
									className='mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-md text-sm font-semibold text-brand-readable outline-none focus-visible:ring-3 focus-visible:ring-ring/50'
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
				<SectionHeading
					eyebrow={copy.processEyebrow}
					title={copy.processTitle}
					description={copy.processDescription}
				/>
				<ol className='mt-10 grid gap-8 md:grid-cols-3'>
					{copy.process.map((step, index) => (
						<li key={step.title} className='border-t border-border pt-6'>
							<span className='font-mono text-sm text-brand-readable'>
								0{index + 1}
							</span>
							<h3 className='mt-4 text-lg font-semibold'>{step.title}</h3>
							<p className='mt-3 text-sm leading-7 text-muted-foreground'>
								{step.description}
							</p>
						</li>
					))}
				</ol>
			</SectionWrapper>
			<SectionWrapper
				reveal={false}
				analyticsSection='ideal_fit'
				variant='tinted'
				spacing='compact'
			>
				<div className='grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-16'>
					<SectionHeading
						eyebrow={copy.fitEyebrow}
						title={copy.fitTitle}
						description={copy.fitDescription}
					/>
					<ul className='flex flex-wrap content-start gap-2.5'>
						{targetIcpCategories.map((category) => (
							<li
								key={category.value}
								className='max-w-full rounded-full border border-border bg-background px-4 py-2.5 text-sm leading-6 text-secondary-foreground'
							>
								{getIcpCategoryLabel(category.value, locale)}
							</li>
						))}
					</ul>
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
								minimumInvestment,
							)}
						/>
						<Link
							href='/pricing'
							className='mt-6 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-brand-readable outline-none focus-visible:ring-3 focus-visible:ring-ring/50'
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
				<div className='rounded-3xl border border-primary/20 bg-primary/10 px-6 py-10 text-center sm:px-12 sm:py-14'>
					<h2 className='mx-auto max-w-3xl text-3xl leading-tight font-semibold tracking-tight text-balance md:text-5xl'>
						{copy.closingTitle}
					</h2>
					<p className='mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground'>
						{copy.closingDescription}
					</p>
					<div className='mt-7 flex flex-col justify-center gap-3 sm:flex-row'>
						<Button
							className='min-h-12 rounded-lg px-6'
							render={<Link href='#hero-audit' />}
						>
							{copy.backToForm}
							<ArrowRightIcon className='size-4 rtl-flip' aria-hidden />
						</Button>
						<Button
							variant='outline'
							className='min-h-12 rounded-lg bg-background px-6'
							render={<Link href='/book-call' />}
						>
							{labels.primaryCTA.label}
						</Button>
					</div>
				</div>
			</SectionWrapper>
		</>
	);
}
