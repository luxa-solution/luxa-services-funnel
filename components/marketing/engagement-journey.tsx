import { buyerJourney } from '@/data/buyer-journey';
import { SectionHeading } from '@/components/marketing/section-heading';
import type { Locale } from '@/lib/locale';

export function EngagementJourney({ locale }: { locale: Locale }) {
	const copy = buyerJourney[locale];
	return (
		<>
			<SectionHeading title={copy.journeyTitle} description={copy.journeyDescription} />
			<ol className='mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4'>
				{copy.journey.map((step, index) => (
					<li key={step.title} className='border-t border-primary/40 pt-6'>
						<span aria-hidden className='font-mono text-sm text-brand-readable'>0{index + 1}</span>
						<h3 className='vh-card-title mt-4'>{step.title}</h3>
						<p className='mt-3 text-sm leading-7 text-muted-foreground'>{step.description}</p>
					</li>
				))}
			</ol>
		</>
	);
}
