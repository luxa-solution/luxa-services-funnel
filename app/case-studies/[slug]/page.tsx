import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CheckIcon, ExternalLinkIcon } from 'lucide-react';

import { BookingCTA } from '@/components/marketing/booking-cta';
import { Container } from '@/components/marketing/container';
import { Eyebrow } from '@/components/marketing/section-heading';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { caseStudies } from '@/data/case-studies';

type CaseStudyPageProps = {
	params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
	return caseStudies.map((caseStudy) => ({ slug: caseStudy.slug }));
}

export async function generateMetadata({
	params,
}: CaseStudyPageProps): Promise<Metadata> {
	const { slug } = await params;
	const caseStudy = caseStudies.find((item) => item.slug === slug);

	return {
		title: caseStudy ? `${caseStudy.title} | Selected Work` : 'Selected Work',
		description: caseStudy?.summary ?? 'A Luxa platform case study.',
	};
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
	const caseStudy = caseStudies.find((item) => item.slug === slug);

	if (!caseStudy) {
		notFound();
	}

	return (
		<>
			<header className='relative overflow-hidden border-b border-border/60 bg-hero-glow'>
				<div
					aria-hidden
					className='pointer-events-none absolute inset-0 bg-grid-lines mask-fade-radial'
				/>
				<div
					aria-hidden
					className='pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent'
				/>
				<Container className='relative flex flex-col gap-6 py-16 md:py-24'>
					<Eyebrow>Case study</Eyebrow>
					<div className='flex flex-wrap gap-2'>
						<Badge className='bg-primary/10 text-primary'>
							{caseStudy.projectType}
						</Badge>
						<Badge variant='outline'>{caseStudy.industry}</Badge>
					</div>
					<h1 className='max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-5xl'>
						{caseStudy.title}
					</h1>
					<p className='max-w-2xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8'>
						{caseStudy.summary}
					</p>
					{caseStudy.liveUrl ? (
						<Button
							size='lg'
							variant='outline'
							className='h-11 w-fit px-5'
							render={
								<a
									href={caseStudy.liveUrl}
									target='_blank'
									rel='noreferrer'
								/>
							}>
							Open live project
							<ExternalLinkIcon data-icon='inline-end' />
						</Button>
					) : null}

					<figure className='surface-glass mt-4 rounded-2xl p-1.5 md:p-2'>
						<div className='screenshot-veil relative aspect-[16/8] overflow-hidden rounded-xl border border-border/60'>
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
					<DetailSection title='Context'>
						<p className='leading-7 text-muted-foreground'>
							{caseStudy.context}
						</p>
					</DetailSection>

					<DetailSection title='The problem'>
						<p className='leading-7 text-muted-foreground'>
							{caseStudy.problem}
						</p>
					</DetailSection>

					<DetailSection title='Constraints'>
						<ul className='space-y-2.5'>
							{caseStudy.constraints.map((constraint) => (
								<li
									key={constraint}
									className='flex items-start gap-3 leading-7 text-muted-foreground'>
									<span
										aria-hidden
										className='mt-2.5 size-1.5 shrink-0 rounded-full bg-chart-4'
									/>
									{constraint}
								</li>
							))}
						</ul>
					</DetailSection>

					<DetailSection title='What Luxa designed'>
						<p className='leading-7 text-muted-foreground'>
							{caseStudy.designed}
						</p>
					</DetailSection>

					<DetailSection title='What Luxa built'>
						<p className='leading-7 text-muted-foreground'>{caseStudy.built}</p>
					</DetailSection>

					{caseStudy.snapshots?.length ? (
						<DetailSection title='Snapshot evidence'>
							<div className='grid gap-4 sm:grid-cols-2'>
								{caseStudy.snapshots.map((snapshot) => (
									<figure
										key={snapshot.src}
										className='surface-elevated overflow-hidden rounded-2xl'>
										<div className='screenshot-veil relative aspect-[16/9] overflow-hidden border-b border-border/60'>
											<Image
												src={snapshot.src}
												alt={snapshot.alt}
												fill
												sizes='(max-width: 768px) 100vw, 50vw'
												className='object-cover object-top'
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

					<DetailSection title='Qualitative outcome'>
						<ul className='space-y-2.5'>
							{caseStudy.outcomes.map((outcome) => (
								<li
									key={outcome}
									className='flex items-start gap-3 leading-7'>
									<CheckIcon
										className='mt-1.5 size-4 shrink-0 text-accent-teal'
										aria-hidden
									/>
									{outcome}
								</li>
							))}
						</ul>
					</DetailSection>

					<DetailSection title='What this means for similar businesses'>
						<p className='leading-7 text-muted-foreground'>
							{caseStudy.meaning}
						</p>
					</DetailSection>
				</div>

				{/* Facts sidebar */}
				<aside className='h-fit space-y-6 lg:sticky lg:top-24'>
					<div className='surface-elevated rounded-2xl p-6'>
						<h2 className='text-xs font-semibold tracking-[0.14em] text-secondary-foreground uppercase'>
							Key modules
						</h2>
						<ul className='mt-4 space-y-2 text-sm text-muted-foreground'>
							{caseStudy.modules.map((module) => (
								<li
									key={module}
									className='flex items-center gap-2'>
									<span
										aria-hidden
										className='size-1 rounded-full bg-primary/70'
									/>
									{module}
								</li>
							))}
						</ul>
					</div>
					<div className='surface-elevated rounded-2xl p-6'>
						<h2 className='text-xs font-semibold tracking-[0.14em] text-secondary-foreground uppercase'>
							Stack
						</h2>
						<ul className='mt-4 flex flex-wrap gap-2'>
							{caseStudy.stack.map((item) => (
								<li
									key={item}
									className='rounded-full border border-border/80 bg-background/60 px-2.5 py-1 text-xs font-medium text-secondary-foreground'>
									{item}
								</li>
							))}
						</ul>
					</div>
				</aside>
			</SectionWrapper>

			<SectionWrapper
				spacing='compact'
				className='pt-0'>
				<BookingCTA
					title='Working through a similar problem?'
					description="Book a Platform Audit and we'll map the workflow, the platform gap, and the right build plan for your situation."
				/>
			</SectionWrapper>
		</>
	);
}
