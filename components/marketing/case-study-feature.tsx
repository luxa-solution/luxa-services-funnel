import Image from 'next/image';
import Link from 'next/link';
import {
	ArrowRightIcon,
	CheckIcon,
	ExternalLinkIcon,
	Layers3Icon,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { marketingCopy } from '@/data/localized';
import { buyerJourney } from '@/data/buyer-journey';
import type { Locale } from '@/lib/locale';
import { cn } from '@/lib/utils';
import type { CaseStudy } from '@/types/marketing';

type CaseStudyFeatureProps = {
	caseStudy: CaseStudy;
	index: number;
	locale?: Locale;
};

function firstSentence(text: string) {
	return text.match(/^[^.]+\.?/)?.[0] ?? text;
}

export function CaseStudyFeature({
	caseStudy,
	index,
	locale = 'en',
}: CaseStudyFeatureProps) {
	const isReversed = index % 2 === 1;
	const visibleModules = caseStudy.modules.slice(0, 4);
	const copy = marketingCopy[locale].labels;

	return (
		<article className='group border-t border-border/60 py-10 first:border-t-0 first:pt-0 last:pb-0 md:py-14'>
			<div className='grid items-center gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12'>
				<figure
					className={cn(
						'relative',
						isReversed && 'lg:order-2',
					)}>
					<div
						aria-hidden
						className='absolute -inset-3 rounded-none bg-linear-to-br from-primary/12 via-primary/8 to-primary/4 blur-xl'
					/>
					<div className='proof-media-frame relative overflow-hidden rounded-none p-1.5'>
						<div
							className='relative aspect-[2/1] overflow-hidden rounded-none border border-border/60 bg-background'>
							<Image
								src={caseStudy.image.src}
								alt={caseStudy.image.alt}
								fill
								sizes='(max-width: 1024px) 100vw, 58vw'
								className='proof-motion-image object-cover object-top'
							/>
						</div>
					</div>
					<figcaption className='mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground'>
						<span className='font-medium text-secondary-foreground'>
							{copy.inspectableSnapshot}
						</span>
						<span aria-hidden>/</span>
						<span>{caseStudy.image.alt}</span>
					</figcaption>
				</figure>

				<div className={cn('space-y-6', isReversed && 'lg:order-1')}>
					<div className='space-y-4'>
						<p className='text-sm text-muted-foreground'>{caseStudy.slug === 'luxa-growth-sales-workspace' ? buyerJourney[locale].internalLabel : buyerJourney[locale].proofLabel}</p>
						<div className='flex flex-wrap gap-2'>
							<Badge className='border border-primary/25 bg-primary/10 text-primary'>
								{caseStudy.projectType}
							</Badge>
							<Badge variant='outline'>{caseStudy.industry}</Badge>
						</div>
						<div className='space-y-3'>
							<h3 className='max-w-xl text-2xl font-semibold tracking-tight text-balance md:text-3xl'>
								<Link
									href={caseStudy.href}
									className='rounded-none outline-none focus-visible:ring-3 focus-visible:ring-ring/50'>
									{caseStudy.title}
								</Link>
							</h3>
							<p className='max-w-xl text-base leading-7 text-muted-foreground'>
								{caseStudy.summary}
							</p>
						</div>
					</div>

					<div className='grid gap-5 border-y border-border/60 py-5 sm:grid-cols-2'>
						<div>
							<p className='text-[10px] font-bold tracking-widest text-muted-foreground uppercase'>
								{copy.problem}
							</p>
							<p className='mt-2 text-sm leading-6 text-secondary-foreground'>
								{firstSentence(caseStudy.problem)}
							</p>
						</div>
						<div>
							<p className='text-[10px] font-bold tracking-widest text-muted-foreground uppercase'>
								{copy.built}
							</p>
							<p className='mt-2 text-sm leading-6 text-secondary-foreground'>
								{firstSentence(caseStudy.built)}
							</p>
						</div>
					</div>

					<ul className='space-y-2.5'>
						{caseStudy.outcomes.slice(0, 2).map((outcome) => (
							<li
								key={outcome}
								className='flex items-start gap-3 text-sm leading-6 text-secondary-foreground'>
								<CheckIcon
									className='mt-1 size-4 shrink-0 text-accent-teal'
									aria-hidden
								/>
								{outcome}
							</li>
						))}
					</ul>

					<div className='flex flex-wrap items-center gap-2'>
						<Layers3Icon
							className='size-4 text-primary'
							aria-hidden
						/>
						{visibleModules.map((module) => (
							<span
								key={module}
								className='rounded-none border border-border/70 bg-background/45 px-2.5 py-1 text-xs text-secondary-foreground'>
								{module}
							</span>
						))}
					</div>

					<div className='flex flex-col gap-3 pt-1 sm:flex-row sm:items-center'>
						<Button
							className='h-10 px-5 text-sm font-semibold'
							render={<Link href={caseStudy.href} />}>
							{copy.viewBuildDetails}
							<ArrowRightIcon
								data-icon='inline-end'
								className='rtl-flip'
							/>
						</Button>
						{caseStudy.liveUrl ? (
							<Button
								variant='outline'
								className='h-10 px-5 text-sm font-medium'
								render={
									<a
										href={caseStudy.liveUrl}
										target='_blank'
										rel='noreferrer'
									/>
								}>
								{copy.openLiveProject}
								<ExternalLinkIcon data-icon='inline-end' />
							</Button>
						) : null}
					</div>
				</div>
			</div>
		</article>
	);
}
