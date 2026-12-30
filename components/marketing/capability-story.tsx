import Link from 'next/link';
import { ArrowUpRightIcon } from 'lucide-react';
import type { Locale } from '@/lib/locale';
import { visualDirection } from '@/data/visual-direction';
import { getLocalizedSolutions } from '@/data/localized-marketing';
import { SectionWrapper } from './section-wrapper';
import { ProductFrame } from './product-frame';

export function CapabilityStory({ locale }: { locale: Locale }) {
	const copy = visualDirection[locale].solutions;
	return (
		<SectionWrapper reveal={false} className='pb-20 pt-4 md:pb-28'>
			<div data-reveal className='capability-stage'>
				<div className='relative z-10 px-6 pt-10 sm:px-12 sm:pt-14 lg:max-w-3xl'>
					<h2 className='editorial-title'>
						{locale === 'ar' ? (
							'برمجيات حول العمل.'
						) : (
							<>
								Built around <span className='display-accent'>the work.</span>
							</>
						)}
					</h2>
					<p className='vh-supporting mt-5 max-w-xl'>{copy.description}</p>
				</div>
				<div className='relative z-10 grid min-w-0 items-end gap-10 px-6 pb-10 pt-10 sm:px-12 sm:pb-12 lg:grid-cols-[1fr_3fr] lg:gap-12'>
					<ul className='flex flex-wrap gap-x-6 gap-y-2 lg:block lg:space-y-4'>
						{getLocalizedSolutions(locale).map((solution) => (
							<li key={solution.slug}>
								<Link
									href={'/solutions#' + solution.slug}
									className='editorial-link text-base'
								>
									{solution.shortTitle}
									<ArrowUpRightIcon className='rtl-flip size-4' aria-hidden />
								</Link>
							</li>
						))}
					</ul>
					<figure className='capability-screen min-w-0'>
						<ProductFrame
							src='/images/projects/lead-workspace.webp'
							alt={copy.caption}
							label='Luxa · Lead workspace'
							sizes='(min-width: 1024px) 900px, 95vw'
						/>
						<figcaption className='mt-4 text-xs leading-5 text-muted-foreground'>
							{copy.caption}
						</figcaption>
					</figure>
				</div>
			</div>
		</SectionWrapper>
	);
}
