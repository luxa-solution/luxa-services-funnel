import type { Metadata } from 'next';
import {
	ClipboardListIcon,
	FileWarningIcon,
	LayersIcon,
	TableIcon,
	UsersIcon,
	WalletIcon,
} from 'lucide-react';

import { BookingCTA } from '@/components/marketing/booking-cta';
import { CaseStudyCard } from '@/components/marketing/case-study-card';
import { CTAButtonGroup } from '@/components/marketing/cta-button-group';
import { FeatureGrid } from '@/components/marketing/feature-grid';
import { HeroSection } from '@/components/marketing/hero-section';
import { IndustryCard } from '@/components/marketing/industry-card';
import { LMSPreviewFrame } from '@/components/marketing/lms-preview-frame';
import { PricingRangeCard } from '@/components/marketing/pricing-range-card';
import { ProcessTimeline } from '@/components/marketing/process-timeline';
import { SectionHeading } from '@/components/marketing/section-heading';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { SolutionCard } from '@/components/marketing/solution-card';
import { StackSecurityGrid } from '@/components/marketing/stack-security-grid';
import { TrustStrip } from '@/components/marketing/trust-strip';
import { WorkflowPreview } from '@/components/marketing/workflow-preview';
import { caseStudies } from '@/data/case-studies';
import { industries } from '@/data/industries';
import { pricingRanges } from '@/data/pricing';
import { processSteps } from '@/data/process';
import { site } from '@/data/site';
import { solutions } from '@/data/solutions';

export const metadata: Metadata = {
	title: 'Luxa — Custom Dashboards and LMS Platforms',
	description:
		'Luxa designs and builds secure business systems — custom dashboards, LMS platforms, internal tools, and SaaS portals — tailored to your workflow, users, and growth plan.',
};

const problems = [
	{
		title: 'Operations run on spreadsheets',
		description:
			'Teams depend on shared files and manual updates. The real system of record is fragile — and only a few people know how to maintain it.',
		icon: TableIcon,
	},
	{
		title: "Admins can't see the whole operation",
		description:
			'Customers, staff, payments, and work status live in separate tools. Every status question means asking someone and waiting.',
		icon: LayersIcon,
	},
	{
		title: 'Customers get a weak digital experience',
		description:
			"Students and clients interact with template portals that don't match the quality of what you actually deliver.",
		icon: UsersIcon,
	},
	{
		title: 'Reporting is slow or unreliable',
		description:
			'Monthly reports mean hours of manual assembly — and the numbers are already stale by the time anyone reads them.',
		icon: FileWarningIcon,
	},
	{
		title: "Tools don't match the workflow",
		description:
			"Off-the-shelf software forces your process into someone else's structure, so the real work happens around the tool.",
		icon: ClipboardListIcon,
	},
	{
		title: 'Paying for SaaS, still working manually',
		description:
			'Multiple subscriptions, and the coordination that actually runs the business still happens in chat threads and inboxes.',
		icon: WalletIcon,
	},
];

const approvalWorkflow = [
	{
		label: 'Request submitted',
		detail:
			'Structured intake replaces messages — no missing fields, clear ownership.',
	},
	{
		label: 'Role-based review',
		detail:
			'Reviewers see context, history, and impact scoped to their permissions.',
	},
	{
		label: 'Decision logged',
		detail: 'Approvals are recorded with a timestamped, audit-ready trail.',
	},
	{
		label: 'Reporting updates',
		detail:
			'Dashboards and exports reflect the change instantly — no manual steps.',
	},
];

export default function HomePage() {
	return (
		<>
			{/* 1. Hero */}
			<HeroSection
				eyebrow='Custom business systems'
				title='Custom dashboards and LMS platforms for businesses that have outgrown manual operations.'
				description='Luxa designs and builds secure business systems — from course platforms to admin dashboards — tailored to your workflow, users, and growth plan.'
				primaryCTA={site.primaryCTA}
				secondaryCTA={site.secondaryCTA}
			/>

			{/* 2. Trust / positioning strip */}
			<TrustStrip items={site.capabilities} />

			{/* 3. Problem section */}
			<SectionWrapper>
				<SectionHeading
					eyebrow='The operational problem'
					title="You didn't hire your team to babysit spreadsheets."
					description="Most businesses don't have a software problem — they have a workflow visibility problem. These are the patterns we see before every build."
				/>
				<div className='mt-12'>
					<FeatureGrid features={problems} />
				</div>
			</SectionWrapper>

			{/* 4. Solutions */}
			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow='What Luxa builds'
					title='Four platform types. One systems-first approach.'
					description='Every build starts from your workflow, roles, and data — not from a template.'
				/>
				<div className='mt-12 grid gap-4 md:grid-cols-2'>
					{solutions.map((solution) => (
						<SolutionCard
							key={solution.slug}
							solution={solution}
						/>
					))}
				</div>
			</SectionWrapper>

			{/* 5. Industries */}
			<SectionWrapper>
				<SectionHeading
					eyebrow="Who it's for"
					title='One Luxa. Built for your vertical.'
					description='The same disciplined platform approach, applied to the workflows that define your industry.'
				/>
				<div className='mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
					{industries.map((industry) => (
						<IndustryCard
							key={industry.slug}
							industry={industry}
						/>
					))}
				</div>
			</SectionWrapper>

			{/* 6. Dashboard / LMS preview */}
			<SectionWrapper variant='glow-violet'>
				<SectionHeading
					eyebrow='Systems thinking'
					title='We design the system, not just the screens.'
					description='Learner portals, admin dashboards, approval workflows, and role-based access — connected as one platform your team can actually operate.'
					align='center'
				/>
				<div className='mt-12 grid items-start gap-6 lg:grid-cols-2'>
					<LMSPreviewFrame />
					<WorkflowPreview
						title='Approval workflow'
						steps={approvalWorkflow}
					/>
				</div>
			</SectionWrapper>

			{/* 7. Process */}
			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow='How we work'
					title='A controlled process, from audit to launch.'
					description='Diagnosis before development. Each phase produces a concrete deliverable you can evaluate before the next begins.'
				/>
				<div className='mt-12'>
					<ProcessTimeline steps={processSteps} />
				</div>
			</SectionWrapper>

			{/* 8. Case studies preview */}
			<SectionWrapper>
				<div className='flex flex-col gap-6 md:flex-row md:items-end md:justify-between'>
					<SectionHeading
						eyebrow='Proof of approach'
						title='Recent platform work.'
						description='Qualitative outcomes from real engagements — no inflated metrics, just what changed.'
					/>
				</div>
				<div className='mt-12 grid gap-4 md:grid-cols-3'>
					{caseStudies.map((caseStudy) => (
						<CaseStudyCard
							key={caseStudy.slug}
							caseStudy={caseStudy}
						/>
					))}
				</div>
			</SectionWrapper>

			{/* 9. Pricing guidance */}
			<SectionWrapper variant='tinted'>
				<SectionHeading
					eyebrow='Investment guidance'
					title='Ranges, not packages.'
					description='Custom platforms depend on scope. These ranges help you plan — the Platform Audit turns them into a concrete number for your build.'
				/>
				<div className='mt-12 grid gap-4 md:grid-cols-2'>
					{pricingRanges.map((pricingRange) => (
						<PricingRangeCard
							key={pricingRange.name}
							pricingRange={pricingRange}
							highlighted={pricingRange.name === 'Focused Platform'}
						/>
					))}
				</div>
				<CTAButtonGroup
					className='mt-10'
					primaryCTA={site.primaryCTA}
					secondaryCTA={{ label: 'See pricing details', href: '/pricing' }}
				/>
			</SectionWrapper>

			{/* 10. Stack / security */}
			<SectionWrapper variant='glow-teal'>
				<SectionHeading
					eyebrow='Engineering you can trust'
					title='Built on proven technology, engineered for the long run.'
					description="Your platform should be maintainable years from now — by us, your team, or anyone you hire. That's a design constraint, not an afterthought."
				/>
				<div className='mt-12'>
					<StackSecurityGrid />
				</div>
			</SectionWrapper>

			{/* 11. Final CTA */}
			<SectionWrapper spacing='compact'>
				<BookingCTA />
			</SectionWrapper>
		</>
	);
}
