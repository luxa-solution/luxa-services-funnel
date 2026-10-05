import { BookingCTA } from '@/components/marketing/booking-cta';
import { PageHeader } from '@/components/marketing/page-header';
import { ProjectShowcase } from '@/components/marketing/project-showcase';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { getProjects } from '@/data/projects';
import { funnelImprovements } from '@/data/funnel-improvements';
import { localizedSite } from '@/data/localized';
import { getServerLocale } from '@/lib/locale-server';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata(
	'/case-studies',
	'Selected Work',
	'Explore Luxa’s completed education platforms and business websites, its sales operations workspace, and ongoing LPG startup work for Refil.',
);
export default async function CaseStudiesPage() {
	const locale = await getServerLocale(),
		copy = funnelImprovements[locale];
	return (
		<>
			<PageHeader
				eyebrow={copy.workEyebrow}
				title={copy.workPageTitle}
				description={copy.workPageDescription}
				primaryCTA={localizedSite[locale].primaryCTA}
			/>
			<SectionWrapper reveal={false} analyticsSection='selected_work'>
				{getProjects(locale).map((project, index) => (
					<ProjectShowcase
						key={project.slug}
						project={project}
						reverse={index % 2 === 1}
						headingLevel={2}
						locale={locale}
					/>
				))}
			</SectionWrapper>
			<SectionWrapper spacing='compact' reveal={false}>
				<BookingCTA showSecondary={false} />
			</SectionWrapper>
		</>
	);
}
