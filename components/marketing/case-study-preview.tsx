import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { marketingCopy } from '@/data/localized';
import type { Locale } from '@/lib/locale';
import type { CaseStudy } from '@/types/marketing';

type CaseStudyPreviewProps = {
	caseStudy: CaseStudy;
	locale: Locale;
};

export function CaseStudyPreview({
	caseStudy,
	locale,
}: CaseStudyPreviewProps) {
	const labels = marketingCopy[locale].labels;

	return (
		<article className='group border-t border-border/70 pt-5'>
			<Link
				href={caseStudy.href}
				className='block rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50'>
				<div className='screenshot-veil relative aspect-[16/9] overflow-hidden rounded-xl border border-border/70 bg-card'>
					<Image
						src={caseStudy.image.src}
						alt={caseStudy.image.alt}
						fill
						sizes='(max-width: 768px) 100vw, 50vw'
						className='object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]'
					/>
				</div>
				<div className='pt-5'>
					<Badge
						variant='outline'
						className='mb-3'>
						{caseStudy.projectType}
					</Badge>
					<h3 className='text-xl font-semibold tracking-tight md:text-2xl'>
						{caseStudy.title}
					</h3>
					<p className='mt-2 max-w-xl text-sm leading-6 text-muted-foreground'>
						{caseStudy.summary}
					</p>
					<span className='mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary'>
						{labels.viewBuildDetails}
						<ArrowRightIcon
							className='rtl-flip size-4 transition-transform group-hover:translate-x-0.5'
							aria-hidden
						/>
					</span>
				</div>
			</Link>
		</article>
	);
}
