import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon, CheckIcon } from 'lucide-react';

import { marketingCopy } from '@/data/localized';
import type { Locale } from '@/lib/locale';
import { cn } from '@/lib/utils';
import type { CaseStudy } from '@/types/marketing';

type CaseStudyPreviewProps = {
	caseStudy: CaseStudy;
	locale: Locale;
	index: number;
};

export function CaseStudyPreview({
	caseStudy,
	locale,
	index,
}: CaseStudyPreviewProps) {
	const labels = marketingCopy[locale].labels;

	return (
		<article className='group'>
			<Link
				href={caseStudy.href}
				className='block outline-none focus-visible:ring-3 focus-visible:ring-ring/50'>
				<figure className='border border-border bg-card'>
					<figcaption className='flex items-center justify-between gap-4 border-b border-border/70 px-4 py-3'>
						<span className='font-mono text-[10px] tracking-[0.12em] text-primary'>
							CASE / 0{index + 1}
						</span>
						<span className='text-[10px] font-semibold tracking-[0.12em] text-muted-foreground uppercase'>
							{caseStudy.industry}
						</span>
					</figcaption>
					<div
						className={cn(
							'screenshot-veil relative overflow-hidden bg-background',
							caseStudy.imageTreatment === 'dark-ui' &&
								'screenshot-veil-dark',
							index === 0 ? 'aspect-[2/1]' : 'aspect-[4/3]',
						)}>
						<Image
							src={caseStudy.image.src}
							alt={caseStudy.image.alt}
							fill
							sizes='(max-width: 768px) 100vw, 55vw'
							className='object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]'
						/>
					</div>
				</figure>

				<div className='pt-6'>
					<p className='text-xs font-semibold tracking-[0.12em] text-primary uppercase'>
						{caseStudy.projectType}
					</p>
					<h3 className='mt-3 text-2xl font-semibold tracking-[-0.025em] md:text-3xl'>
						{caseStudy.title}
					</h3>
					<p className='mt-3 max-w-xl text-sm leading-6 text-muted-foreground'>
						{caseStudy.summary}
					</p>
					<p className='mt-5 flex max-w-xl items-start gap-3 border-s border-primary/40 ps-4 text-sm leading-6 text-secondary-foreground'>
						<CheckIcon
							className='mt-1 size-4 shrink-0 text-accent-teal'
							aria-hidden
						/>
						{caseStudy.outcomes[0]}
					</p>
					<span className='mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary'>
						{labels.viewBuildDetails}
						<ArrowRightIcon
							className='rtl-flip size-4 transition-transform group-hover:translate-x-1'
							aria-hidden
						/>
					</span>
				</div>
			</Link>
		</article>
	);
}
