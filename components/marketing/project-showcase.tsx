import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRightIcon } from 'lucide-react';
import type { Locale } from '@/lib/locale';
import { funnelImprovements } from '@/data/funnel-improvements';
import { visualDirection } from '@/data/visual-direction';
import { workCategoryLabels } from '@/data/work-categories';
import type { Project } from '@/data/projects';
import { projectStatusLabel } from '@/lib/project-status';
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
	const screenshot = project.screenshots[0],
		copy = funnelImprovements[locale];
	return (
		<figure className='min-w-0'>
			<div
				className='project-visual-stage'
				data-work-kind={project.workCategory}
			>
				{screenshot ? (
					<a
					className='project-image-link relative block aspect-[4/3] overflow-hidden rounded-xl sm:aspect-[2.04/1]'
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
							sizes='(max-width: 768px) 90vw, (max-width: 1280px) 85vw, 1060px'
							preload={priority}
							className='object-cover object-top'
						/>
					</a>
				) : (
					<div
						className='project-placeholder flex aspect-[2/1] flex-col items-center justify-center gap-3 px-6 text-center'
						role='img'
						aria-label={project.name + ': ' + copy.placeholder}
					>
						<span className='text-xl font-medium'>{project.name}</span>
						<span className='text-sm text-muted-foreground'>
							{copy.placeholder}
						</span>
					</div>
				)}
			</div>
			<figcaption className='mt-3 text-xs leading-6 text-muted-foreground'>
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
	const Heading = headingLevel === 2 ? 'h2' : 'h3',
		copy = funnelImprovements[locale];
	return (
		<article
			className={cn('work-showcase min-w-0', reverse && 'work-showcase-offset')}
			data-reveal
			data-project-showcase={project.slug}
		>
			<ProjectImage project={project} locale={locale} />
			<div className='mt-6 grid gap-5 sm:mt-8 md:grid-cols-[1fr_0.9fr] md:gap-16'>
				<div>
					<p className='flex flex-wrap items-center gap-3 text-xs font-medium text-muted-foreground'>
						<span>{workCategoryLabels[locale][project.workCategory]}</span>
						<span aria-hidden>·</span>
						<span
							className={
								project.status !== 'Completed' ? 'text-brand-readable' : ''
							}
						>
							{projectStatusLabel(project.status, locale)}
						</span>
					</p>
					<Heading className='mt-3 text-2xl leading-tight font-medium sm:text-3xl'>
						{project.name}
					</Heading>
				</div>
				<div>
					<p className='text-base leading-7 text-muted-foreground'>
						{project.summary}
					</p>
					<div className='mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium'>
						<Link
							href={'/case-studies/' + project.slug}
							className='editorial-link'
							data-project={project.slug}
						>
							{visualDirection[locale].work.context}
							<ArrowUpRightIcon className='rtl-flip size-4' aria-hidden />
						</Link>
						{project.url && (
							<a
								href={project.url}
								target='_blank'
								rel='noopener noreferrer'
								className='editorial-link text-muted-foreground'
								data-project={project.slug}
							>
								{copy.visit}
								<span className='sr-only'> ({copy.newTab})</span>
								<ArrowUpRightIcon className='size-4' aria-hidden />
							</a>
						)}
					</div>
				</div>
			</div>
		</article>
	);
}
