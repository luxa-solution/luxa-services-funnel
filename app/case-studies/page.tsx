import { BookingCTA } from '@/components/marketing/booking-cta';
import { PageHeader } from '@/components/marketing/page-header';
import { WorkBrowser } from '@/components/marketing/work-browser';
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
				<WorkBrowser
					projects={getProjects(locale)}
					locale={locale}
					headingLevel={2}
				/>
			</SectionWrapper>
			<SectionWrapper spacing='compact' reveal={false}>
				<BookingCTA showSecondary={false} />
			</SectionWrapper>
		</>
	);
}
