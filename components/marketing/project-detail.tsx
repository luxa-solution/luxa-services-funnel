import Image from 'next/image';
import Link from 'next/link';
import { BookingCTA } from './booking-cta';
import { ProjectReview } from './client-reviews';
import { PageHeader } from './page-header';
import { ProjectImage } from './project-showcase';
import { SectionWrapper } from './section-wrapper';
import { StructuredData } from './structured-data';
import { breadcrumbSchema } from '@/lib/seo';
import type { Project } from '@/data/projects';
import { projectStatusLabel } from '@/lib/project-status';
import { funnelImprovements } from '@/data/funnel-improvements';
import type { Locale } from '@/lib/locale';
export function ProjectDetail({
	project,
	locale,
}: {
	project: Project;
	locale: Locale;
}) {
	const copy = funnelImprovements[locale];
	return (
		<>
			<StructuredData
				data={breadcrumbSchema([
					{ name: locale === 'ar' ? 'الرئيسية' : 'Home', path: '/' },
					{ name: copy.workEyebrow, path: '/case-studies' },
					{ name: project.name, path: '/case-studies/' + project.slug },
				])}
			/>
			<PageHeader
				eyebrow={
					project.category +
					' · ' +
					projectStatusLabel(project.status, locale)
				}
				title={project.name}
				description={project.summary}
			/>
			<SectionWrapper
				reveal={false}
				className='grid gap-12 lg:grid-cols-[0.7fr_1.3fr]'
			>
				<div>
					<h2 className='vh-section-title'>{copy.enables}</h2>
					<p className='mt-6 leading-7 text-muted-foreground'>
						{project.businessOutcome}
					</p>
					<dl className='mt-8 space-y-4 text-sm'>
						<div>
							<dt className='text-muted-foreground'>{copy.industry}</dt>
							<dd className='mt-1'>{project.industry}</dd>
						</div>
						<div>
							<dt className='text-muted-foreground'>{copy.status}</dt>
							<dd className='mt-1'>
								{projectStatusLabel(project.status, locale)}
							</dd>
						</div>
					</dl>
					{project.url && (
						<a
							href={project.url}
							target='_blank'
							rel='noopener noreferrer'
							data-project={project.slug}
							className='mt-8 inline-block font-medium underline underline-offset-4'
						>
							{copy.visit}
							<span className='sr-only'> ({copy.newTab})</span>
						</a>
					)}
					<ProjectReview projectSlug={project.slug} locale={locale} />
					<p className='mt-6'>
						<Link
							href='/case-studies'
							className='text-sm text-muted-foreground underline underline-offset-4'
						>
							{copy.back}
						</Link>
					</p>
				</div>
				<div className='min-w-0 space-y-8'>
					<ProjectImage project={project} priority locale={locale} />
					{project.screenshots.slice(1).map((screenshot) => (
						<figure key={screenshot.src}>
							<a
								href={screenshot.src}
								target='_blank'
								rel='noopener noreferrer'
								aria-label={
									copy.openImage +
									' — ' +
									project.name +
									' (' +
									copy.newTab +
									')'
								}
								className='relative block aspect-[4/3] overflow-hidden border border-border bg-muted sm:aspect-[2/1]'
								data-project={project.slug}
							>
								<Image
									src={screenshot.src}
									alt={screenshot.alt}
									fill
									sizes='(max-width: 1024px) calc(100vw - 48px), 720px'
									className='object-cover sm:object-contain'
								/>
							</a>
							<figcaption className='mt-4 text-sm text-muted-foreground'>
								{screenshot.caption}
							</figcaption>
						</figure>
					))}
				</div>
			</SectionWrapper>
			<SectionWrapper spacing='compact' reveal={false}>
				<BookingCTA showSecondary={false} />
			</SectionWrapper>
		</>
	);
}
