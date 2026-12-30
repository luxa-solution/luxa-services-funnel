import type { Locale } from '@/lib/locale';
import { getProjects } from '@/data/projects';
import { visualDirection } from '@/data/visual-direction';
import { WorkBrowser } from './work-browser';
import { SectionWrapper } from './section-wrapper';
export function SelectedWork({ locale }: { locale: Locale }) {
	const copy = visualDirection[locale].work;
	return (
		<SectionWrapper
			id='selected-work'
			analyticsSection='selected_work'
			reveal={false}
			className='pb-20 pt-8 md:pb-28'
		>
			<div data-reveal className='mb-10 flex flex-wrap items-end justify-between gap-6'>
				<h2 className='editorial-title'>
					{locale === 'ar' ? (
						'أعمال مختارة.'
					) : (
						<>
							Selected work, <span className='display-accent'>in focus.</span>
						</>
					)}
				</h2>
				<p className='max-w-sm text-base leading-7 text-muted-foreground'>
					{copy.description}
				</p>
			</div>
			<WorkBrowser projects={getProjects(locale)} locale={locale} />
		</SectionWrapper>
	);
}
