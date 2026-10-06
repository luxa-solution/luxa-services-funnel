import { HeadingAccent } from '@/components/marketing/heading-accent';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import { ArrowUpRightIcon } from 'lucide-react';
import { AuditForm } from '@/components/audit/audit-form';
import { BookingCTA } from '@/components/marketing/booking-cta';
import { PricingRangeCard } from '@/components/marketing/pricing-range-card';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@/components/ui/accordion';
import { business, formatInvestmentAmount } from '@/data/business';
import { getLocalizedPricing } from '@/data/localized-marketing';
import { quoteCopy } from '@/data/quote';
import { getServerLocale } from '@/lib/locale-server';

export const metadata = pageMetadata(
	'/pricing',
	'Request a Quote & Pricing Guidance',
	'Tell Luxa what you want to improve or build. Request a tailored quote and explore indicative pricing for custom software.',
);

export default async function PricingPage() {
	const locale = await getServerLocale();
	const copy = quoteCopy[locale];
	const pricing = getLocalizedPricing(locale);
	return (
		<>
			<SectionWrapper
				patterned
				reveal={false}
				analyticsSection='hero'
				className='pt-12 md:pt-20'
			>
				<div className='grid items-start gap-8 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-16'>
					<div className='lg:pt-5'>
						<p className='text-xs font-semibold uppercase tracking-[0.16em] text-brand-readable'>
							{copy.eyebrow}
						</p>
						<h1 className='vh-page-title mt-5 max-w-xl'>
							<HeadingAccent>{copy.title}</HeadingAccent>
						</h1>
						<p className='mt-6 max-w-lg text-base leading-7 text-muted-foreground md:text-lg'>
							{copy.description}
						</p>
					</div>
					<div
						id='quote-request'
						className='scroll-mt-28 lg:col-start-2 lg:row-start-1 lg:row-span-2'
					>
						<AuditForm intent='quote_request' />
					</div>
					<div className='lg:col-start-1 lg:row-start-2'>
						<ol className='max-w-lg divide-y divide-border/60 border-y border-border/60'>
							{copy.steps.map((step, i) => (
								<li key={step.title} className='flex gap-5 py-5'>
									<span
										aria-hidden
										className='pt-0.5 text-xs font-medium tabular-nums text-brand-readable'
									>
										{String(i + 1).padStart(2, '0')}
									</span>
									<div>
										<h2 className='text-sm font-semibold'>{step.title}</h2>
										<p className='mt-1 text-sm leading-6 text-muted-foreground'>
											{step.description}
										</p>
									</div>
								</li>
							))}
						</ol>
						<Link
							href='/case-studies'
							className='mt-6 inline-flex items-center gap-2 text-sm font-medium underline decoration-border underline-offset-4 hover:decoration-current'
						>
							{copy.workLink}
							<ArrowUpRightIcon
								className='size-4 rtl:-scale-x-100'
								aria-hidden
							/>
						</Link>
					</div>
				</div>
			</SectionWrapper>
			<SectionWrapper spacing='compact' analyticsSection='investment'>
				<div className='overflow-hidden border border-border bg-card/60'>
					<div className='grid lg:grid-cols-[1.2fr_1fr]'>
						<div className='p-6 md:p-10 lg:p-12'>
							<p className='text-xs font-semibold uppercase tracking-[0.14em] text-brand-readable'>
								{copy.guidanceEyebrow}
							</p>
							<h2 className='mt-4 max-w-lg text-3xl font-semibold leading-tight tracking-tight md:text-4xl'>
								{copy.guidanceTitle}
							</h2>
							<p className='mt-4 max-w-lg text-sm leading-7 text-muted-foreground'>
								{copy.guidanceDescription}
							</p>
						</div>
						<div className='relative bg-primary/[0.06] p-6 md:p-10 lg:p-12'>
							<span
								aria-hidden
								className='absolute inset-y-8 start-0 hidden w-px bg-primary/30 lg:block'
							/>
							<p className='text-sm font-medium text-brand-readable'>
								{copy.entryScope}
							</p>
							<div className='mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1'>
								<span className='text-sm text-muted-foreground'>
									{copy.startingAt}
								</span>
								<span
									dir='ltr'
									className='text-6xl font-medium leading-none tracking-[-0.06em] md:text-7xl'
								>
									{formatInvestmentAmount(
										business.investment.focusedImprovement.minimumThousands,
									)}
								</span>
								<span className='text-xs text-muted-foreground'>USD</span>
							</div>
							<p className='mt-4 text-xs leading-6 text-muted-foreground'>
								{copy.minimumNote}
							</p>
							<Link
								href='#quote-request'
								className='mt-6 inline-flex min-h-11 items-center gap-3 text-sm font-medium underline decoration-primary/40 underline-offset-8 hover:decoration-current'
							>
								{copy.entryCta}
								<ArrowUpRightIcon
									aria-hidden
									className='size-4 rtl:-scale-x-100'
								/>
							</Link>
						</div>
					</div>
					<Accordion className='border-t border-border px-6 md:px-10'>
						<AccordionItem value='ranges' className='border-0'>
							<AccordionTrigger className='py-6 text-sm font-medium'>
								{copy.rangeDisclosure}
							</AccordionTrigger>
							<AccordionContent>
								<p className='mb-6 text-sm leading-6 text-muted-foreground'>
									{copy.rangeNote}
								</p>
								<div className='grid gap-4 pb-4 lg:grid-cols-3'>
									{pricing.ranges
										.filter((range) => range.id !== 'audit')
										.map((range) => (
											<PricingRangeCard
												key={range.id}
												pricingRange={range}
												locale={locale}
											/>
										))}
								</div>
							</AccordionContent>
						</AccordionItem>
					</Accordion>
				</div>
				<h2 className='mt-12 text-xl font-semibold tracking-tight'>
					{copy.factorsTitle}
				</h2>
				<div className='mt-6 grid gap-px border border-border bg-border md:grid-cols-3'>
					{copy.factors.map((factor, i) => {
						return (
							<div key={factor.title} className='bg-background p-6 md:p-8'>
								<span
									aria-hidden
									className='mb-8 block text-sm font-medium tabular-nums text-brand-readable'
								>
									{String(i + 1).padStart(2, '0')}
								</span>
								<h3 className='max-w-60 text-xl font-medium leading-snug tracking-tight'>
									{factor.title}
								</h3>
								<p className='mt-3 text-sm leading-7 text-muted-foreground'>
									{factor.description}
								</p>
							</div>
						);
					})}
				</div>
			</SectionWrapper>
			<SectionWrapper spacing='compact'>
				<div className='grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16'>
					<div>
						<h2 className='max-w-sm text-3xl font-semibold tracking-tight md:text-4xl'>
							{copy.faqTitle}
						</h2>
						<p className='mt-5 max-w-sm text-sm leading-7 text-muted-foreground'>
							{copy.faqIntro}
						</p>
					</div>
					<Accordion className='border border-border bg-card/40 px-5 md:px-8'>
						{copy.faqs.map((faq) => (
							<AccordionItem key={faq.question} value={faq.question}>
								<AccordionTrigger className='min-h-20 gap-6 py-6 text-start text-base leading-6 hover:text-brand-readable'>
									{faq.question}
								</AccordionTrigger>
								<AccordionContent className='text-sm leading-7 text-muted-foreground'>
									{faq.answer}
								</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
				</div>
			</SectionWrapper>
			<SectionWrapper spacing='compact' reveal={false}>
				<BookingCTA secondaryHref='#quote-request' />
			</SectionWrapper>
		</>
	);
}
