import { ProjectDetail } from '@/components/marketing/project-detail';
import { projects, getProjects } from '@/data/projects';
import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CheckIcon, ExternalLinkIcon } from 'lucide-react';

import { BookingCTA } from '@/components/marketing/booking-cta';
import { Container } from '@/components/marketing/container';
import { EditorialBackdrop } from '@/components/marketing/editorial-backdrop';
import { Eyebrow } from '@/components/marketing/section-heading';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { caseStudies } from '@/data/case-studies';
import { caseStudyDetailCopy } from '@/data/localized';
import { getLocalizedCaseStudies } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';
import { cn } from '@/lib/utils';

type CaseStudyPageProps = {
	params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
	return [
		...new Set([
			...caseStudies.map((p) => p.slug),
			...projects.map((p) => p.slug),
		]),
	].map((slug) => ({ slug }));
}

export async function generateMetadata({
	params,
}: CaseStudyPageProps): Promise<Metadata> {
	const { slug } = await params;
	const locale = await getServerLocale();
	const project = getProjects(locale).find(
		(p) =>
			p.slug === slug && !caseStudies.some((study) => study.slug === p.slug),
	);
	if (project)
		return pageMetadata(
			'/case-studies/' + slug,
			project.name + ' | Selected Work',
			project.summary,
			project.screenshots[0]?.src,
		);
	const copy = caseStudyDetailCopy[locale];
	const caseStudy = getLocalizedCaseStudies(locale).find(
		(item) => item.slug === slug,
	);

	return pageMetadata(
		'/case-studies/' + slug,
		caseStudy
			? caseStudy.title + ' | ' + copy.metadataTitleSuffix
			: copy.metadataTitleSuffix,
		caseStudy?.summary ?? copy.metadataFallbackDescription,
		caseStudy?.image.src,
	);
}

function DetailSection({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<section className='space-y-3'>
			<h2 className='text-xl font-semibold tracking-tight md:text-2xl'>
				{title}
			</h2>
			{children}
		</section>
	);
}

export default async function CaseStudyDetailPage({
	params,
}: CaseStudyPageProps) {
	const { slug } = await params;
	const locale = await getServerLocale();
	const project = getProjects(locale).find(
		(p) =>
			p.slug === slug && !caseStudies.some((study) => study.slug === p.slug),
	);
	if (project) return <ProjectDetail project={project} locale={locale} />;
	const copy = caseStudyDetailCopy[locale];
	const caseStudy = getLocalizedCaseStudies(locale).find(
		(item) => item.slug === slug,
	);

	if (!caseStudy) {
		notFound();
	}

	return (
		<>
			<header className='relative isolate overflow-hidden border-b border-border/70 bg-hero-glow'>
				<EditorialBackdrop />
				<Container className='relative py-18 md:py-24 lg:max-w-7xl lg:py-28'>
					<div className='grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(20rem,4fr)] lg:items-end lg:gap-24'>
						<div className='animate-rise max-w-4xl'>
							<Eyebrow>{copy.eyebrow}</Eyebrow>
							<div className='mt-6 flex flex-wrap gap-2'>
								<Badge className='bg-primary/10 text-primary'>
									{caseStudy.projectType}
								</Badge>
								<Badge variant='outline'>{caseStudy.industry}</Badge>
							</div>
							<h1 className='vh-page-title mt-6'>{caseStudy.title}</h1>
						</div>
						<div className='animate-rise animate-rise-delay-2 border-s border-primary/35 ps-6 md:ps-8'>
							<p className='text-base leading-7 text-muted-foreground md:text-lg md:leading-8'>
								{caseStudy.summary}
							</p>
							{caseStudy.liveUrl ? (
								<Button
									size='lg'
									variant='outline'
									className='mt-7 h-11 w-fit px-5'
									render={
										<a
											href={caseStudy.liveUrl}
											target='_blank'
											rel='noreferrer'
										/>
									}
								>
									{copy.openLiveProject}
									<ExternalLinkIcon data-icon='inline-end' />
								</Button>
							) : null}
						</div>
					</div>

					<figure className='surface-glass animate-rise animate-rise-delay-3 mt-14 rounded-none p-1.5 md:mt-18 md:p-2'>
						<div className='relative aspect-[16/8] overflow-hidden rounded-none border border-border/60 bg-background'>
							<Image
								src={caseStudy.image.src}
								alt={caseStudy.image.alt}
								fill
								priority
								sizes='(max-width: 1024px) 100vw, 960px'
								className='object-cover object-top'
							/>
						</div>
						<figcaption className='px-3 py-2.5 text-xs text-muted-foreground'>
							{caseStudy.image.alt}
						</figcaption>
					</figure>
				</Container>
			</header>

			<SectionWrapper className='grid gap-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-16'>
				{/* Narrative */}
				<div className='space-y-12'>
					<DetailSection title={copy.context}>
						<p className='leading-7 text-muted-foreground'>
							{caseStudy.context}
						</p>
					</DetailSection>

					<DetailSection title={copy.problem}>
						<p className='leading-7 text-muted-foreground'>
							{caseStudy.problem}
						</p>
					</DetailSection>

					<DetailSection title={copy.constraints}>
						<ul className='space-y-2.5'>
							{caseStudy.constraints.map((constraint) => (
								<li
									key={constraint}
									className='flex items-start gap-3 leading-7 text-muted-foreground'
								>
									<span
										aria-hidden
										className='mt-2.5 size-1.5 shrink-0 rounded-none bg-chart-4'
									/>
									{constraint}
								</li>
							))}
						</ul>
					</DetailSection>

					<DetailSection title={copy.designed}>
						<p className='leading-7 text-muted-foreground'>
							{caseStudy.designed}
						</p>
					</DetailSection>

					<DetailSection title={copy.built}>
						<p className='leading-7 text-muted-foreground'>{caseStudy.built}</p>
					</DetailSection>

					{caseStudy.snapshots?.length ? (
						<DetailSection title={copy.snapshotEvidence}>
							<div className='grid gap-4 sm:grid-cols-2'>
								{caseStudy.snapshots.map((snapshot, index) => (
									<figure
										key={snapshot.src}
										className={cn(
											'surface-elevated overflow-hidden rounded-none',
											index === 0 && 'sm:col-span-2',
										)}
									>
										<div
											className={cn(
												'relative overflow-hidden border-b border-border/60 bg-background',
												index === 0 ? 'aspect-[16/8]' : 'aspect-[16/9]',
											)}
										>
											<Image
												src={snapshot.src}
												alt={snapshot.alt}
												fill
												sizes='(max-width: 768px) 100vw, 50vw'
												className='object-contain object-top'
											/>
										</div>
										<figcaption className='px-4 py-3 text-sm text-secondary-foreground'>
											{snapshot.caption}
										</figcaption>
									</figure>
								))}
							</div>
						</DetailSection>
					) : null}

					<DetailSection title={copy.qualitativeOutcome}>
						<ul className='space-y-2.5'>
							{caseStudy.outcomes.map((outcome) => (
								<li key={outcome} className='flex items-start gap-3 leading-7'>
									<CheckIcon
										className='mt-1.5 size-4 shrink-0 text-accent-teal'
										aria-hidden
									/>
									{outcome}
								</li>
							))}
						</ul>
					</DetailSection>

					<DetailSection title={copy.meaning}>
						<p className='leading-7 text-muted-foreground'>
							{caseStudy.meaning}
						</p>
					</DetailSection>
				</div>

				{/* Facts sidebar */}
				<aside className='h-fit space-y-6 lg:sticky lg:top-24'>
					<div className='surface-elevated rounded-none p-6'>
						<h2 className='text-xs font-semibold tracking-[0.14em] text-secondary-foreground uppercase'>
							{copy.keyModules}
						</h2>
						<ul className='mt-4 space-y-2 text-sm text-muted-foreground'>
							{caseStudy.modules.map((module) => (
								<li key={module} className='flex items-center gap-2'>
									<span
										aria-hidden
										className='size-1 rounded-none bg-primary/70'
									/>
									{module}
								</li>
							))}
						</ul>
					</div>
					<div className='surface-elevated rounded-none p-6'>
						<h2 className='text-xs font-semibold tracking-[0.14em] text-secondary-foreground uppercase'>
							{copy.stack}
						</h2>
						<ul className='mt-4 flex flex-wrap gap-2'>
							{caseStudy.stack.map((item) => (
								<li
									key={item}
									className='rounded-none border border-border/80 bg-background/60 px-2.5 py-1 text-xs font-medium text-secondary-foreground'
								>
									{item}
								</li>
							))}
						</ul>
					</div>
				</aside>
			</SectionWrapper>

			<SectionWrapper spacing='compact' className='pt-0'>
				<BookingCTA
					title={copy.bookingTitle}
					description={copy.bookingDescription}
				/>
			</SectionWrapper>
		</>
	);
}
