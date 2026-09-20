import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon, CheckIcon, ExternalLinkIcon } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { marketingCopy } from '@/data/localized';
import { buyerJourney } from '@/data/buyer-journey';
import type { Locale } from '@/lib/locale';
import type { CaseStudy } from '@/types/marketing';

type CaseStudyCardProps = {
	caseStudy: CaseStudy;
	locale?: Locale;
};

function firstSentence(text: string) {
	return text.match(/^[^.]+\.?/)?.[0] ?? text;
}

/**
 * Proof card, product screenshot under a dark veil, project type badges,
 * then the qualitative outcome. Visual evidence first, claims second.
 */
export function CaseStudyCard({ caseStudy, locale = 'en' }: CaseStudyCardProps) {
	const copy = marketingCopy[locale].labels;

	return (
		<article className='group surface-elevated card-lift relative flex flex-col overflow-hidden rounded-none hover:border-primary/40'>
			<div className='relative aspect-[16/9] overflow-hidden border-b border-border/60 bg-background'>
				<Image
					src={caseStudy.image.src}
					alt={caseStudy.image.alt}
					fill
					sizes='(max-width: 768px) 100vw, 33vw'
					className='card-motion-image object-cover object-top'
				/>
				<div className='media-badge-row absolute bottom-3 left-4 z-10 flex flex-wrap gap-2'>
					<Badge className='border border-primary/25 bg-background/70 text-primary backdrop-blur-sm'>
						{caseStudy.projectType}
					</Badge>
					<Badge
						variant='outline'
						className='bg-background/70 backdrop-blur-sm'>
						{caseStudy.industry}
					</Badge>
				</div>
			</div>
			<div className='flex flex-1 flex-col p-6'>
				<p className='mb-3 text-sm text-muted-foreground'>{caseStudy.slug === 'luxa-growth-sales-workspace' ? buyerJourney[locale].internalLabel : buyerJourney[locale].proofLabel}</p>
				<h3 className='text-lg font-semibold tracking-tight'>
					<Link
						href={caseStudy.href}
						className='rounded-none outline-none focus-visible:ring-3 focus-visible:ring-ring/50'>
						{caseStudy.title}
					</Link>
				</h3>
				<p className='mt-2 text-sm leading-6 text-muted-foreground'>
					{caseStudy.summary}
				</p>
				<div className='mt-4 flex-1 space-y-3 rounded-none border border-border/60 bg-background/35 p-4 text-sm'>
					<p>
						<span className='block text-[10px] font-bold tracking-widest text-muted-foreground uppercase'>
							{copy.problem}
						</span>
						<span className='mt-1 block leading-6 text-secondary-foreground'>
							{firstSentence(caseStudy.problem)}
						</span>
					</p>
					<p>
						<span className='block text-[10px] font-bold tracking-widest text-muted-foreground uppercase'>
							{copy.built}
						</span>
						<span className='mt-1 block leading-6 text-secondary-foreground'>
							{firstSentence(caseStudy.built)}
						</span>
					</p>
					<p className='flex items-start gap-2 leading-6 text-secondary-foreground'>
						<CheckIcon
							className='mt-1 size-4 shrink-0 text-accent-teal'
							aria-hidden
						/>
						{caseStudy.outcomes[0]}
					</p>
				</div>
				<Link
					href={caseStudy.href}
					className='mt-5 flex items-center gap-1.5 border-t border-border/60 pt-4 text-sm font-medium text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50'>
					{copy.viewBuildDetails}
					<ArrowRightIcon
						data-icon='inline-end'
						className='rtl-flip'
					/>
				</Link>
				{caseStudy.liveUrl ? (
					<a
						href={caseStudy.liveUrl}
						target='_blank'
						rel='noreferrer'
						className='mt-2 inline-flex w-fit items-center gap-1.5 rounded-none text-xs font-medium text-secondary-foreground outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50'>
						{copy.openLiveProject}
						<ExternalLinkIcon
							className='size-3.5'
							aria-hidden
						/>
					</a>
				) : null}
			</div>
		</article>
	);
}
