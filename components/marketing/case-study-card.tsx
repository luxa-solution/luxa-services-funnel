import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon, CheckIcon } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import type { CaseStudy } from '@/types/marketing';

type CaseStudyCardProps = {
	caseStudy: CaseStudy;
};

/**
 * Proof card — product screenshot under a dark veil, project type badges,
 * then the qualitative outcome. Visual evidence first, claims second.
 */
export function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
	return (
		<article className='group surface-elevated card-lift relative flex flex-col overflow-hidden rounded-2xl hover:border-primary/40'>
			<div className='screenshot-veil relative aspect-[16/9] overflow-hidden border-b border-border/60'>
				<Image
					src={caseStudy.image.src}
					alt={caseStudy.image.alt}
					fill
					sizes='(max-width: 768px) 100vw, 33vw'
					className='object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]'
				/>
				<div className='absolute bottom-3 left-4 z-10 flex flex-wrap gap-2'>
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
				<h3 className='text-lg font-semibold tracking-tight'>
					<Link
						href={caseStudy.href}
						className='outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50'>
						{caseStudy.title}
					</Link>
				</h3>
				<p className='mt-2 flex-1 text-sm leading-6 text-muted-foreground'>
					{caseStudy.summary}
				</p>
				<ul className='mt-4 space-y-2 text-sm text-secondary-foreground'>
					{caseStudy.outcomes.slice(0, 2).map((outcome) => (
						<li
							key={outcome}
							className='flex items-start gap-2'>
							<CheckIcon
								className='mt-0.5 size-4 shrink-0 text-accent-teal'
								aria-hidden
							/>
							{outcome}
						</li>
					))}
				</ul>
				<p className='mt-5 flex items-center gap-1.5 border-t border-border/60 pt-4 text-sm font-medium text-primary'>
					Read the case study
					<ArrowRightIcon
						className='size-4 transition-transform group-hover:translate-x-0.5'
						aria-hidden
					/>
				</p>
			</div>
		</article>
	);
}
