import type { Locale } from '@/lib/locale';
import { funnelImprovements } from '@/data/funnel-improvements';
import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/data/projects';
import { cn } from '@/lib/utils';

export function ProjectImage({
	project,
	priority = false,
	locale = 'en',
}: {
	project: Project;
	priority?: boolean;
	locale?: Locale;
}) {
	const screenshot = project.screenshots[0];
	const copy = funnelImprovements[locale];
	return (
		<figure className='min-w-0'>
			<div className='relative aspect-[4/3] overflow-hidden rounded-none border border-border bg-muted sm:aspect-[2/1]'>
				{screenshot ? (
					<a
						className='absolute inset-0'
						href={screenshot.src}
						target='_blank'
						rel='noopener noreferrer'
						aria-label={
							copy.openImage + ' ' + project.name + ' (' + copy.newTab + ')'
						}
						data-project={project.slug}
					>
						<Image
							src={screenshot.src}
							alt={screenshot.alt}
							fill
							sizes='(max-width: 1024px) calc(100vw - 48px), 640px'
							priority={priority}
							className='object-cover sm:object-contain'
						/>
					</a>
				) : (
					<div
						className='flex h-full flex-col items-center justify-center gap-3 px-6 text-center'
						role='img'
						aria-label={project.name + ': ' + copy.placeholder}
					>
						<span className='text-xl font-semibold text-foreground'>
							{project.name}
						</span>
						<span className='text-sm text-muted-foreground'>
							{copy.placeholder}
						</span>
					</div>
				)}
			</div>
			<figcaption className='mt-3 text-sm leading-6 text-muted-foreground'>
				{screenshot?.caption ?? copy.placeholderCaption}
			</figcaption>
		</figure>
	);
}

export function ProjectShowcase({
	project,
	reverse = false,
	headingLevel = 3,
	locale = 'en',
}: {
	project: Project;
	reverse?: boolean;
	headingLevel?: 2 | 3;
	locale?: Locale;
}) {
	const Heading = headingLevel === 2 ? 'h2' : 'h3';
	const copy = funnelImprovements[locale];
	return (
		<article
			className={cn(
				'grid items-center gap-8 border-t border-border py-12 lg:gap-16 lg:py-16',
				reverse
					? 'lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)]'
					: 'lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)]',
			)}
		>
			<div className={cn('max-w-lg', reverse && 'lg:order-2')}>
				<p className='text-sm leading-6 text-muted-foreground'>
					{project.category} <span aria-hidden>·</span>{' '}
					{project.status === 'Completed' ? copy.completed : copy.ongoing}
				</p>
				<Heading className='vh-section-title mt-4'>{project.name}</Heading>
				<p className='mt-4 text-base leading-7 text-muted-foreground'>
					{project.summary}
				</p>
				<div className='mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium'>
					<Link
						href={'/case-studies/' + project.slug}
						className='underline underline-offset-4'
						data-project={project.slug}
					>
						{copy.workContext}{' '}
						<span aria-hidden className='rtl-flip'>
							→
						</span>
					</Link>
					{project.url && (
						<a
							href={project.url}
							target='_blank'
							rel='noopener noreferrer'
							className='text-muted-foreground underline underline-offset-4'
							data-project={project.slug}
						>
							{copy.visit} <span aria-hidden>→</span>
							<span className='sr-only'> ({copy.newTab})</span>
						</a>
					)}
				</div>
			</div>
			<div className={cn('min-w-0', reverse && 'lg:order-1')}>
				<ProjectImage project={project} locale={locale} />
			</div>
		</article>
	);
}
