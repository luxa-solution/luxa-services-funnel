import Link from 'next/link';
import { HeroSection } from '@/components/marketing/hero-section';
import { ProblemSection } from '@/components/marketing/problem-section';
import { SelectedWork } from '@/components/marketing/selected-work';
import { SectionHeading } from '@/components/marketing/section-heading';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { BookingCTA } from '@/components/marketing/booking-cta';
import {
	Accordion,
	AccordionItem,
	AccordionTrigger,
	AccordionContent,
} from '@/components/ui/accordion';
import { homepageCopy } from '@/data/homepage';
import { business, formatInvestmentAmount } from '@/data/business';
import {
	getLocalizedSolutions,
	getLocalizedIndustries,
} from '@/data/localized-marketing';
import { funnelImprovements } from '@/data/funnel-improvements';
import { getServerLocale } from '@/lib/locale-server';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata(
	'/',
	'Custom Business Systems & Platforms',
	'Luxa helps education teams, operations businesses, logistics startups, and SaaS founders reduce manual work and connect important workflows. Book a Platform Audit.',
);
export default async function HomePage() {
	const locale = await getServerLocale(),
		copy = homepageCopy[locale],
		improvements = funnelImprovements[locale];
	const solutions = getLocalizedSolutions(locale),
		industries = getLocalizedIndustries(locale);
	const minimumInvestment = formatInvestmentAmount(
		business.investment.tiers.starter.minimumThousands,
	);
	return (
		<>
			<HeroSection locale={locale} />
			<ProblemSection locale={locale} />
			<SectionWrapper reveal={false} variant='tinted'>
				<SectionHeading
					eyebrow={copy.solutionsEyebrow}
					title={copy.solutionsTitle}
					description={copy.solutionsDescription}
				/>
				<div className='mt-12 grid gap-x-16 sm:grid-cols-2'>
					{solutions.map((solution, index) => (
						<article
							key={solution.slug}
							className='border-t border-border py-8'
						>
							<h3 className='vh-card-title'>{copy.outcomes[index]}</h3>
							<p className='mt-4 max-w-lg text-base leading-7 text-muted-foreground'>
								{solution.summary}
							</p>
							<Link
								href={'/solutions#' + solution.slug}
								className='mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium underline underline-offset-4'
							>
								{solution.shortTitle}
								<span className='rtl-flip' aria-hidden>
									→
								</span>
							</Link>
						</article>
					))}
				</div>
			</SectionWrapper>
			<SectionWrapper reveal={false} analyticsSection='ideal_fit'>
				<SectionHeading
					eyebrow={copy.fitEyebrow}
					title={copy.fitTitle}
					description={copy.fitDescription}
				/>
				<div className='mt-12 grid gap-x-16 sm:grid-cols-2'>
					{industries.map((industry) => (
						<article
							key={industry.slug}
							className='border-t border-border py-8'
						>
							<h3 className='vh-card-title'>
								<Link
									href={industry.href}
									className='underline-offset-4 hover:underline'
								>
									{industry.title}
								</Link>
							</h3>
							<p className='mt-4 max-w-lg text-base leading-7 text-muted-foreground'>
								{industry.summary}
							</p>
						</article>
					))}
				</div>
				<p className='mt-4 max-w-2xl text-base leading-7 text-muted-foreground'>
					{locale === 'ar'
						? 'للشركات اللوجستية الناشئة، قد يبدأ ذلك بطلبات العملاء وتنسيق الموردين.'
						: 'For logistics startups, that can start with customer orders and vendor coordination.'}{' '}
					<Link
						href='/case-studies/refil'
						className='text-foreground underline underline-offset-4'
					>
						{locale === 'ar'
							? 'استكشف مشروع Refil الجاري.'
							: 'Explore the ongoing Refil project.'}
					</Link>
				</p>
			</SectionWrapper>
			<SelectedWork locale={locale} />
			<SectionWrapper
				reveal={false}
				variant='tinted'
				analyticsSection='platform_audit'
			>
				<SectionHeading
					eyebrow={copy.processEyebrow}
					title={copy.processTitle}
					description={copy.processDescription}
				/>
				<ol className='mt-12 grid gap-8 md:grid-cols-3'>
					{copy.process.map((step, index) => (
						<li key={step.title} className='border-t border-border pt-8'>
							<span className='text-sm text-muted-foreground' aria-hidden>
								0{index + 1}
							</span>
							<h3 className='vh-card-title mt-4'>{step.title}</h3>
							<p className='mt-4 text-base leading-7 text-muted-foreground'>
								{step.description}
							</p>
						</li>
					))}
				</ol>
				<Link
					href='/audit'
					className='mt-8 inline-flex min-h-11 items-center font-medium underline underline-offset-4'
				>
					{improvements.auditLink}
				</Link>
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
							className='mt-6 inline-flex min-h-11 items-center font-medium underline underline-offset-4'
						>
							{copy.pricingLink}
						</Link>
					</div>
					<div>
						<h2 className='vh-card-title mb-4'>{copy.faqTitle}</h2>
						<Accordion>
							{copy.faqs.map((faq, index) => (
								<AccordionItem key={faq.question} value={index}>
									<AccordionTrigger className='min-h-16 gap-4 py-5 text-base'>
										{faq.question}
									</AccordionTrigger>
									<AccordionContent className='pb-5 text-base leading-7 text-muted-foreground'>
										{index === 2
											? locale === 'ar'
												? 'أرسل استفساراً قصيراً عبر صفحة مراجعة المنصة أو اختر موعداً للمكالمة. إرسال النموذج لا يحجز مكالمة تلقائياً.'
												: 'Send a short enquiry through the Platform Audit page, or choose a call time directly. Sending the enquiry does not book a call automatically.'
											: faq.answer}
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
					showSecondary={false}
				/>
			</SectionWrapper>
		</>
	);
}
