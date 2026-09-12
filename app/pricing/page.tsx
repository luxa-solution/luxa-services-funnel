import type { Metadata } from 'next';
import Link from 'next/link';
import {
	ArrowUpRightIcon,
	LayersIcon,
	NetworkIcon,
	RouteIcon,
} from 'lucide-react';
import { AuditForm } from '@/components/audit/audit-form';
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

export const metadata: Metadata = {
	title: 'Request a Quote & Pricing Guidance',
	description:
		'Tell Luxa what you want to improve or build. Request a tailored quote and explore indicative pricing for custom software.',
};

export default async function PricingPage() {
	const locale = await getServerLocale();
	const copy = quoteCopy[locale];
	const pricing = getLocalizedPricing(locale);
	const icons = [LayersIcon, NetworkIcon, RouteIcon];
	return (
		<>
			<SectionWrapper
				reveal={false}
				analyticsSection='hero'
				className='pt-12 md:pt-20'
			>
				<div className='grid items-start gap-8 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-16'>
					<div className='lg:pt-5'>
						<p className='text-xs font-semibold uppercase tracking-[0.16em] text-brand-readable'>
							{copy.eyebrow}
						</p>
						<h1 className='mt-5 max-w-xl text-4xl font-semibold leading-[1.08] tracking-tight text-balance md:text-6xl'>
							{copy.title}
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
				<div className='overflow-hidden rounded-[1.25rem] border border-border bg-card/60'>
					<div className='grid gap-8 p-6 md:p-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16'>
						<div>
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
						<div className='rounded-[0.875rem] border border-border bg-background/60 p-6'>
							<p className='text-sm font-medium'>{copy.newBuild}</p>
							<div className='mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1'>
								<span className='text-sm text-muted-foreground'>
									{copy.startingAt}
								</span>
								<span
									dir='ltr'
									className='text-4xl font-semibold tracking-tight'
								>
									{formatInvestmentAmount(
										business.investment.tiers.starter.minimumThousands,
									)}
								</span>
								<span className='text-xs text-muted-foreground'>USD</span>
							</div>
							<p className='mt-4 text-xs leading-6 text-muted-foreground'>
								{copy.minimumNote}
							</p>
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
				<div className='mt-6 grid gap-8 md:grid-cols-3'>
					{copy.factors.map((factor, i) => {
						const Icon = icons[i];
						return (
							<div key={factor.title} className='border-t border-border pt-5'>
								<Icon aria-hidden className='mb-4 size-5 text-brand-readable' />
								<h3 className='text-base font-medium'>{factor.title}</h3>
								<p className='mt-2 text-sm leading-6 text-muted-foreground'>
									{factor.description}
								</p>
							</div>
						);
					})}
				</div>
			</SectionWrapper>
			<SectionWrapper spacing='compact'>
				<div className='grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16'>
					<h2 className='text-3xl font-semibold tracking-tight'>
						{copy.faqTitle}
					</h2>
					<Accordion>
						{copy.faqs.map((faq) => (
							<AccordionItem key={faq.question} value={faq.question}>
								<AccordionTrigger className='py-5 text-base'>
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
		</>
	);
}
