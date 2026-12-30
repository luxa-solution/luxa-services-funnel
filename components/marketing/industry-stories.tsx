import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRightIcon } from 'lucide-react';
import type { Locale } from '@/lib/locale';
import { visualDirection } from '@/data/visual-direction';
import { SectionWrapper } from './section-wrapper';
import { ProductFrame } from './product-frame';

export function IndustryStories({ locale }: { locale: Locale }) {
	const copy = visualDirection[locale].industries;
	return (
		<SectionWrapper
			analyticsSection='ideal_fit'
			reveal={false}
			className='pb-24 pt-20 md:pb-32'
		>
			<div data-reveal className='mb-12 flex flex-wrap items-end justify-between gap-6 lg:mb-16'>
				<h2 className='editorial-title max-w-3xl'>
					{copy.title}
					<span className='display-accent block'>{copy.accent}</span>
				</h2>
				<p className='max-w-xs text-base leading-7 text-muted-foreground'>
					{copy.description}
				</p>
			</div>
			<div className='industry-composition'>
				<article data-reveal className='industry-education min-w-0'>
					<div className='px-6 pt-8 sm:px-10 sm:pt-10'>
						<p className='vh-eyebrow text-brand-readable'>{copy.education}</p>
						<h3 className='mt-4 max-w-lg text-2xl font-medium leading-tight sm:text-3xl'>
							{copy.educationProblem}
						</h3>
						<p className='mt-4 max-w-md text-base leading-7 text-muted-foreground'>
							{copy.educationDescription}
						</p>
						<Link href='/industries/education' className='editorial-link mt-4'>
							{copy.explore}
							<ArrowUpRightIcon className='rtl-flip size-4' aria-hidden />
						</Link>
					</div>
					<figure className='industry-education-visual'>
						<ProductFrame
							src='/images/projects/school-management.webp'
							label='Rawdah · School management'
							alt={copy.educationVisual}
							sizes='(min-width: 1024px) 650px, 90vw'
						/>
						<figcaption className='mt-3 text-xs leading-5 text-muted-foreground'>
							{copy.educationVisual}
						</figcaption>
					</figure>
				</article>
				<article data-reveal className='industry-training min-w-0'>
					<p className='vh-eyebrow'>{copy.healthcare}</p>
					<h3 className='mt-4 max-w-md text-2xl font-medium leading-snug'>
						{copy.healthcareProblem}
					</h3>
					<p className='mt-4 max-w-md text-base leading-7 text-muted-foreground'>
						{copy.healthcareDescription}
					</p>
					<ol className='training-path mt-7'>
						{copy.healthcareFlow.map((step, i) => (
							<li key={step}>
								<span aria-hidden>0{i + 1}</span>
								{step}
							</li>
						))}
					</ol>
					<p className='mt-3 text-xs text-muted-foreground'>{copy.concept}</p>
					<Link
						href='/industries/healthcare-training'
						className='editorial-link mt-4'
					>
						{copy.explore}
						<ArrowUpRightIcon className='rtl-flip size-4' aria-hidden />
					</Link>
				</article>
				<article data-reveal className='industry-operation min-w-0'>
					<div className='relative aspect-[2/1] overflow-hidden rounded-xl'>
						<Image
							src='/images/projects/lead-workspace.webp'
							alt={
								locale === 'ar'
									? 'نظام Luxa الداخلي لتوزيع العملاء ومتابعة الخطوات التالية'
									: 'Luxa lead workspace showing ownership and next-action tracking'
							}
							fill
							sizes='(min-width: 1024px) 500px, 90vw'
							className='object-cover object-top'
						/>
					</div>
					<p className='vh-eyebrow mt-6'>{copy.operations}</p>
					<h3 className='mt-3 text-2xl font-medium leading-snug'>
						{copy.operationsProblem}
					</h3>
					<p className='mt-3 text-base leading-7 text-muted-foreground'>
						{copy.operationsDescription}
					</p>
					<Link
						href='/industries/business-operations'
						className='editorial-link mt-4'
					>
						{copy.explore}
						<ArrowUpRightIcon className='rtl-flip size-4' aria-hidden />
					</Link>
				</article>
				<article data-reveal className='industry-founders min-w-0'>
					<p className='vh-eyebrow'>{copy.founders}</p>
					<h3 className='mt-4 max-w-md text-2xl font-medium leading-snug'>
						{copy.foundersProblem}
					</h3>
					<p className='mt-4 max-w-md text-base leading-7 text-muted-foreground'>
						{copy.foundersDescription}
					</p>
					<Link
						href='/industries/saas-founders'
						className='editorial-link mt-4'
					>
						{copy.explore}
						<ArrowUpRightIcon className='rtl-flip size-4' aria-hidden />
					</Link>
					<figure className='mt-7 overflow-hidden rounded-xl border border-border'>
						<div className='relative aspect-[2/1]'>
							<Image
								src='/images/projects/lynkz-analytics.webp'
								alt={
									locale === 'ar'
										? 'بوابة Lynkz لإدارة الروابط والتحليلات'
										: 'Lynkz SaaS portal for links and analytics'
								}
								fill
								sizes='(min-width: 1024px) 500px, 90vw'
								className='object-cover object-top'
							/>
						</div>
					</figure>
				</article>
			</div>
		</SectionWrapper>
	);
}
