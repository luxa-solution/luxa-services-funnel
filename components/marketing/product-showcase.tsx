import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

type ShowcaseItem = {
	src: string;
	alt: string;
	caption: string;
	detail: string;
};

const showcaseItems: ShowcaseItem[] = [
	{
		src: '/images/luxa-showcase2.png',
		alt: 'Learning platform website designed and built by Luxa for an education business',
		caption: 'Education platform',
		detail: 'Courses, enrollment, and learner experience in one system',
	},
	{
		src: '/images/luxa-showcase3.png',
		alt: 'Brand and portfolio site designed and built by Luxa',
		caption: 'Brand & product site',
		detail: 'A public surface that matches the quality of the work behind it',
	},
];

type ProductShowcaseProps = {
	className?: string;
};

/**
 * Real production work, framed, not a gallery dump. Two builds, dark veils,
 * captions, and a path to the case studies.
 */
export function ProductShowcase({ className }: ProductShowcaseProps) {
	return (
		<div className={cn('grid gap-5 md:grid-cols-2', className)}>
			{showcaseItems.map((item) => (
				<figure
					key={item.src}
					className='group card-lift surface-glass relative overflow-hidden rounded-none border-border/70 p-1.5 hover:border-primary/30'>
					<div className='screenshot-veil relative aspect-[16/10] overflow-hidden rounded-none'>
						<Image
							src={item.src}
							alt={item.alt}
							fill
							sizes='(max-width: 768px) 100vw, 50vw'
							className='object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]'
						/>
					</div>
					<figcaption className='pointer-events-none absolute inset-x-4 bottom-4'>
						<p className='text-sm font-semibold text-foreground'>
							{item.caption}
						</p>
						<p className='mt-0.5 text-xs leading-5 text-secondary-foreground/90'>
							{item.detail}
						</p>
					</figcaption>
				</figure>
			))}
			<div className='md:col-span-2'>
				<Link
					href='/case-studies'
					className='group inline-flex items-center gap-1.5 rounded-none text-sm font-medium text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50'>
					See how these systems were scoped and built
					<ArrowRightIcon
						className='size-4 transition-transform group-hover:translate-x-0.5'
						aria-hidden
					/>
				</Link>
			</div>
		</div>
	);
}
