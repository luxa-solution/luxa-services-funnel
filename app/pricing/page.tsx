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
import { faqs } from '@/data/faqs';
import {
	pricingExcluded,
	pricingFactors,
	pricingIncluded,
	pricingRanges,
} from '@/data/pricing';
import { site } from '@/data/site';

export const metadata: Metadata = {
	title: 'Pricing Guidance',
	description:
		'Luxa pricing guidance for platform audits, starter builds, focused platforms, and expanded platform engagements — ranges, not fixed packages.',
};

export default function PricingPage() {
	return (
		<>
			<PageHeader
				eyebrow='Pricing guidance'
				title='Guidance ranges, not fixed packages.'
				description='Every platform is scoped around workflows, roles, integrations, and launch expectations. These ranges show what engagements typically look like — the Platform Audit confirms the right path before anything is built.'
				primaryCTA={site.primaryCTA}
			/>

			<SectionWrapper>
				<div className='grid gap-4 md:grid-cols-2'>
					{pricingRanges.map((pricingRange) => (
						<PricingRangeCard
							key={pricingRange.name}
							pricingRange={pricingRange}
							highlighted={pricingRange.name === 'Focused Platform'}
						/>
					))}
				</div>
				<p className='mt-6 text-sm leading-6 text-muted-foreground'>
					All ranges are guidance, not quotes. Final scope and investment are
					confirmed after the Platform Audit and System Blueprint.
				</p>
			</SectionWrapper>

			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow='What moves the range'
					title='Factors that shape the investment.'
					description='Pricing follows scope. These are the variables that matter most when we plan a build.'
				/>
				<div className='mt-12'>
					<FeatureGrid
						features={pricingFactors}
						columns={3}
					/>
				</div>
			</SectionWrapper>

			<SectionWrapper spacing='compact'>
				<div className='grid gap-4 md:grid-cols-2'>
					<div className='rounded-2xl border border-border/80 bg-card p-6 md:p-8'>
						<h2 className='text-lg font-semibold tracking-tight'>
							Included in every engagement
						</h2>
						<ul className='mt-5 space-y-3 text-sm leading-6'>
							{pricingIncluded.map((item) => (
								<li
									key={item}
									className='flex items-start gap-3'>
									<CheckIcon
										className='mt-0.5 size-4 shrink-0 text-chart-2'
										aria-hidden
									/>
									{item}
								</li>
							))}
						</ul>
					</div>
					<div className='rounded-2xl border border-border/80 bg-card p-6 md:p-8'>
						<h2 className='text-lg font-semibold tracking-tight'>
							Not included by default
						</h2>
						<ul className='mt-5 space-y-3 text-sm leading-6 text-muted-foreground'>
							{pricingExcluded.map((item) => (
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
						eyebrow='Common questions'
						title='Pricing and process, answered.'
						description="If your question isn't here, the fastest way to get a real answer is the Platform Audit."
					/>
					<Accordion className='rounded-2xl border border-border/80 bg-card px-6'>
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
					title='Want a real number for your project?'
					description="Book a Platform Audit. We'll scope your workflows, roles, and integrations, then give you a build plan with honest guidance — before any commitment."
				/>
			</SectionWrapper>
		</>
	);
}
