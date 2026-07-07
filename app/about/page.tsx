import type { Metadata } from 'next';

import { BookingCTA } from '@/components/marketing/booking-cta';
import { FeatureGrid } from '@/components/marketing/feature-grid';
import { PageHeader } from '@/components/marketing/page-header';
import { ProcessTimeline } from '@/components/marketing/process-timeline';
import { SectionHeading } from '@/components/marketing/section-heading';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { StackSecurityGrid } from '@/components/marketing/stack-security-grid';
import { processSteps } from '@/data/process';
import { site } from '@/data/site';

export const metadata: Metadata = {
	title: 'About',
	description:
		'Luxa designs and builds custom business systems (dashboards, LMS platforms, internal tools, and SaaS portals) for teams that have outgrown generic software.',
};

const beliefs = [
	{
		title: 'Systems should match the workflow',
		description:
			'Generic tools force your team to work the way the software works. We build the reverse: software shaped around how your business already operates.',
	},
	{
		title: 'Diagnosis before development',
		description:
			'Every engagement starts with a Platform Audit. Scoping failures kill platform projects, so we front-load the thinking, not the code.',
	},
	{
		title: 'Scope honesty over scope creep',
		description:
			"We'd rather tell you not to build something than sell you a system you don't need. Ranges are guidance, recommendations are honest.",
	},
	{
		title: 'Operational software is serious software',
		description:
			"Role-based access, audit trails, and reliable reporting aren't add-ons. They're the baseline for systems businesses depend on.",
	},
];

const whatWeBuild = [
	{
		title: 'Business dashboards',
		description:
			'Executive overviews, approval workflows, and reporting that replace spreadsheet coordination with operational visibility.',
	},
	{
		title: 'Custom LMS platforms',
		description:
			'Student portals, paid enrollment, course delivery, and admin operations for education and training businesses.',
	},
	{
		title: 'Internal tools',
		description:
			'Staff workflows, approvals, and internal portals that remove the manual steps holding your operations together.',
	},
	{
		title: 'SaaS portals',
		description:
			'Auth, billing, customer dashboards, and admin consoles: engineered from validated MVP to scalable platform.',
	},
];

export default function AboutPage() {
	return (
		<>
			<PageHeader
				eyebrow='About Luxa'
				title='Built for businesses that have outgrown their tools.'
				description='Luxa is a platform partner for teams whose operations no longer fit inside spreadsheets, template LMS products, or off-the-shelf software. We design and build the system your workflow actually needs.'
				primaryCTA={site.primaryCTA}
				secondaryCTA={site.secondaryCTA}
			/>

			<SectionWrapper>
				<SectionHeading
					eyebrow='What we believe'
					title='Principles that shape every build.'
				/>
				<div className='mt-12'>
					<FeatureGrid
						features={beliefs}
						columns={2}
					/>
				</div>
			</SectionWrapper>

			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow='What we build'
					title='Four system types. One operational standard.'
					description='Different surfaces, same foundations: role-based access, clear workflows, and reporting your leadership can trust.'
				/>
				<div className='mt-12'>
					<FeatureGrid
						features={whatWeBuild}
						columns={2}
					/>
				</div>
			</SectionWrapper>

			<SectionWrapper>
				<SectionHeading
					eyebrow='How we work'
					title='A process built around clarity.'
					description='Every engagement moves through the same phases; each one ends with a deliverable you keep, whether or not you continue.'
				/>
				<div className='mt-12'>
					<ProcessTimeline steps={processSteps} />
				</div>
			</SectionWrapper>

			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow='Engineering standards'
					title='Built with the stack that fits the work.'
					description='Luxa is not tied to one vendor recipe. We choose practical, widely supported tools around the workflow, risk, budget, and long-term maintainability of each platform.'
				/>
				<div className='mt-12'>
					<StackSecurityGrid />
				</div>
			</SectionWrapper>

			<SectionWrapper spacing='compact'>
				<BookingCTA description='Bring the workflow problem. The Platform Audit turns it into a build plan.' />
			</SectionWrapper>
		</>
	);
}
