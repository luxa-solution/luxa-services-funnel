import type { Metadata } from 'next';
import { CheckIcon, MinusIcon } from 'lucide-react';

import { BookingCTA } from '@/components/marketing/booking-cta';
import { FeatureGrid } from '@/components/marketing/feature-grid';
import { PageHeader } from '@/components/marketing/page-header';
import { PricingRangeCard } from '@/components/marketing/pricing-range-card';
import { SectionHeading } from '@/components/marketing/section-heading';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@/components/ui/accordion';
import { localizedSite, pricingPageCopy } from '@/data/localized';
import {
	getLocalizedFaqs,
	getLocalizedPricing,
} from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: 'Pricing Guidance',
	description:
		'Luxa pricing guidance for platform audits, starter builds, focused platforms, and expanded platform engagements: ranges, not fixed packages.',
};

export default async function PricingPage() {
	const locale = await getServerLocale();
	const copy = pricingPageCopy[locale];
	const cta = localizedSite[locale];
	const pricing = getLocalizedPricing(locale);
	const faqs = getLocalizedFaqs(locale);

	return (
		<>
			<PageHeader
				eyebrow={copy.hero.eyebrow}
				title={copy.hero.title}
				description={copy.hero.description}
				primaryCTA={cta.primaryCTA}
			/>

			<SectionWrapper>
				<div className='grid gap-4 md:grid-cols-2'>
					{pricing.ranges.map((pricingRange) => (
						<PricingRangeCard
							key={pricingRange.name}
							pricingRange={pricingRange}
							highlighted={pricingRange.range === '$15k-$35k'}
							locale={locale}
						/>
					))}
				</div>
				<p className='mt-6 text-sm leading-6 text-muted-foreground'>
					{copy.rangeNote}
				</p>
			</SectionWrapper>

			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow={copy.factors.eyebrow}
					title={copy.factors.title}
					description={copy.factors.description}
				/>
				<div className='mt-12'>
					<FeatureGrid
						features={pricing.factors}
						columns={3}
					/>
				</div>
			</SectionWrapper>

			<SectionWrapper spacing='compact'>
				<div className='grid gap-4 md:grid-cols-2'>
					<div className='surface-elevated rounded-2xl p-6 md:p-8'>
						<h2 className='text-lg font-semibold tracking-tight'>
							{copy.includedTitle}
						</h2>
						<ul className='mt-5 space-y-3 text-sm leading-6'>
							{pricing.included.map((item) => (
								<li
									key={item}
									className='flex items-start gap-3'>
									<CheckIcon
										className='mt-0.5 size-4 shrink-0 text-accent-teal'
										aria-hidden
									/>
									{item}
								</li>
							))}
						</ul>
					</div>
					<div className='surface-elevated rounded-2xl p-6 md:p-8'>
						<h2 className='text-lg font-semibold tracking-tight'>
							{copy.excludedTitle}
						</h2>
						<ul className='mt-5 space-y-3 text-sm leading-6 text-muted-foreground'>
							{pricing.excluded.map((item) => (
								<li
									key={item}
									className='flex items-start gap-3'>
									<MinusIcon
										className='mt-0.5 size-4 shrink-0 text-muted-foreground'
										aria-hidden
									/>
									{item}
								</li>
							))}
						</ul>
					</div>
				</div>
			</SectionWrapper>

			<SectionWrapper variant='tinted'>
				<div className='grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'>
					<SectionHeading
						eyebrow={copy.faq.eyebrow}
						title={copy.faq.title}
						description={copy.faq.description}
					/>
					<Accordion className='surface-elevated rounded-2xl px-6'>
						{faqs.map((faq) => (
							<AccordionItem
								key={faq.question}
								value={faq.question}>
								<AccordionTrigger className='py-4 text-base'>
									{faq.question}
								</AccordionTrigger>
								<AccordionContent className='pb-4 leading-6 text-muted-foreground'>
									{faq.answer}
								</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
				</div>
			</SectionWrapper>

			<SectionWrapper spacing='compact'>
				<BookingCTA
					title={copy.booking.title}
					description={copy.booking.description}
				/>
			</SectionWrapper>
		</>
	);
}
