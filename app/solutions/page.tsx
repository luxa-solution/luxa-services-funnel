import type { Metadata } from 'next';
import Link from 'next/link';
import { ProjectStartingPoint } from '@/components/marketing/project-starting-point';
import { buyerJourney } from '@/data/buyer-journey';
import { SectionHeading } from '@/components/marketing/section-heading';

import { BookingCTA } from '@/components/marketing/booking-cta';
import { PageHeader } from '@/components/marketing/page-header';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { funnelCopy } from '@/data/funnel';
import { localizedSite } from '@/data/localized';
import { getLocalizedSolutions } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: 'Solutions',
	description:
		'Explore custom learning platforms, business dashboards, internal tools, and customer portals from Luxa, with examples of the tasks each can support.',
};

export default async function SolutionsPage() {
	const locale = await getServerLocale();
	const copy = funnelCopy[locale].solutions;
	const cta = localizedSite[locale].primaryCTA;
	const solutions = getLocalizedSolutions(locale);

	return (
		<>
			<PageHeader
				eyebrow={copy.eyebrow}
				title={copy.title}
				description={copy.description}
				primaryCTA={cta}
			/>

			<SectionWrapper>
				<SectionHeading title={buyerJourney[locale].startTitle} description={buyerJourney[locale].startDescription} />
				<ProjectStartingPoint locale={locale} />
			</SectionWrapper>
			<SectionWrapper reveal={false}>
				<div className='divide-y divide-border/70 border-y border-border/70'>
					{solutions.map((solution, index) => (
						<article
							id={solution.slug}
							key={solution.slug}
							className='scroll-mt-24 py-9 first:pt-8 last:pb-8 md:py-12'>
							<div className='grid gap-5 md:grid-cols-[4rem_minmax(0,5fr)_minmax(15rem,3fr)] md:gap-8'>
								<p
									aria-hidden
									className='font-mono text-xs text-muted-foreground'>
									{String(index + 1).padStart(2, '0')}
								</p>
								<div>
									<h2 className='text-2xl font-semibold tracking-tight'>
										{solution.title}
									</h2>
									<p className='mt-3 max-w-2xl text-base leading-7 text-muted-foreground'>
										{solution.summary}
									</p>
									<Link href={solution.href} className='mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-brand-readable underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring'>{locale === 'ar' ? 'استكشف الحل' : 'Explore the solution'}<span className='sr-only'>: {solution.title}</span></Link>
								</div>
								<div>
									<p className='text-xs font-semibold tracking-[0.14em] text-secondary-foreground uppercase'>
										{copy.idealFor}
									</p>
									<ul className='mt-3 flex flex-wrap gap-2'>
										{solution.idealFor.map((item) => (
											<li
												key={item}
												className='rounded-none border border-border/80 px-2.5 py-1 text-xs text-muted-foreground'>
												{item}
											</li>
										))}
									</ul>
								</div>
							</div>
						</article>
					))}
				</div>
			</SectionWrapper>

			<SectionWrapper
				spacing='compact'
				className='pt-0'>
				<BookingCTA />
			</SectionWrapper>
		</>
	);
}
