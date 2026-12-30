import Link from 'next/link';
import { HeroSection } from '@/components/marketing/hero-section';
import { CapabilityStory } from '@/components/marketing/capability-story';
import { IndustryStories } from '@/components/marketing/industry-stories';
import { AuditStory } from '@/components/marketing/audit-story';
import { ProblemSection } from '@/components/marketing/problem-section';
import { ClientReviews } from '@/components/marketing/client-reviews';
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
import { getServerLocale } from '@/lib/locale-server';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata(
	'/',
	'Custom Business Systems & Platforms',
	'Luxa helps education teams, operations businesses, logistics startups, and SaaS founders reduce manual work and connect important workflows. Book a Platform Audit.',
);
export default async function HomePage() {
	const locale = await getServerLocale(),
		copy = homepageCopy[locale];
	const minimumInvestment = formatInvestmentAmount(
		business.investment.tiers.starter.minimumThousands,
	);
	return (
		<>
			<HeroSection locale={locale} />
			<ProblemSection locale={locale} />
			<CapabilityStory locale={locale} />
			<IndustryStories locale={locale} />
			<SelectedWork locale={locale} />
			<ClientReviews locale={locale} />
			<AuditStory locale={locale} />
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
					description={copy.closingDescription}
					showSecondary={false}
				/>
			</SectionWrapper>
		</>
	);
}
