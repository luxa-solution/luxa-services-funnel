import type { Locale } from '@/lib/locale';
import { getProjects } from '@/data/projects';
import { funnelImprovements } from '@/data/funnel-improvements';
import { ProjectShowcase } from './project-showcase';
import { SectionHeading } from './section-heading';
import { SectionWrapper } from './section-wrapper';
export function SelectedWork({ locale }: { locale: Locale }) {
	const copy = funnelImprovements[locale];
	return (
		<SectionWrapper
			id='selected-work'
			analyticsSection='selected_work'
			reveal={false}
		>
			<SectionHeading
				eyebrow={copy.workEyebrow}
				title={copy.workTitle}
				description={copy.workDescription}
			/>
			<div className='mt-12'>
				{getProjects(locale)
					.filter((p) => p.featured)
					.map((project, index) => (
						<ProjectShowcase
							key={project.slug}
							project={project}
							reverse={index % 2 === 1}
							locale={locale}
						/>
					))}
			</div>
		</SectionWrapper>
	);
}
