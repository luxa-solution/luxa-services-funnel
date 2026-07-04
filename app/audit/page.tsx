import type { Metadata } from 'next';
import {
	ClipboardCheckIcon,
	CompassIcon,
	FileSearchIcon,
	MessagesSquareIcon,
} from 'lucide-react';

import { AuditForm } from '@/components/audit/audit-form';
import { Container } from '@/components/marketing/container';
import {
	Eyebrow,
	SectionHeading,
} from '@/components/marketing/section-heading';
import { SectionWrapper } from '@/components/marketing/section-wrapper';

export const metadata: Metadata = {
	title: 'Platform Audit',
	description:
		'Request a Luxa Platform Audit — a structured review of your workflows, tools, and platform gaps that produces a clear build recommendation before any commitment.',
};

const afterSubmission = [
	{
		title: 'We review your context',
		description:
			'Your workflows, current tools, and problem description are reviewed before any call — so the conversation starts informed, not from zero.',
		icon: FileSearchIcon,
	},
	{
		title: 'You book the audit call',
		description:
			'A focused working session where we map your operations, roles, and the gaps between how work happens and what your tools support.',
		icon: MessagesSquareIcon,
	},
	{
		title: 'You get a recommendation',
		description:
			"A clear read on what to build, what to skip, and what it would take — including honest guidance if a custom platform isn't the right move yet.",
		icon: CompassIcon,
	},
];

const auditLooksFor = [
	'Where manual coordination is absorbing time your team should spend elsewhere',
	'Which workflows are held together by spreadsheets, chat threads, and memory',
	'Where role confusion and missing permissions create risk or rework',
	"What reporting your leadership needs but can't currently see",
	'Which system — dashboard, LMS, internal tool, or portal — solves the most first',
];

const whoItsFor = [
	'Education and training businesses outgrowing template LMS tools',
	'Operations teams coordinating real work through spreadsheets',
	'Healthcare training providers who need progress visibility and records',
	'SaaS founders deciding what to build next — or rebuild properly',
];

export default function AuditPage() {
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
				<Container className='relative flex flex-col gap-5 py-16 md:py-24'>
					<Eyebrow>Platform Audit</Eyebrow>
					<h1 className='max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-5xl'>
						Diagnosis before development.
					</h1>
					<p className='max-w-2xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8'>
						The Platform Audit is a structured review of how your business
						actually operates — and where a custom system would change that. It
						ends with a clear recommendation, not a sales pitch.
					</p>
					<p className='text-sm font-medium text-secondary-foreground'>
						Five short steps — about three minutes.
					</p>
				</Container>
			</header>

			<SectionWrapper className='grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16'>
				<div>
					<h2 className='sr-only'>Audit request form</h2>
					<AuditForm />
				</div>

				<aside className='space-y-10 lg:pt-2'>
					<section className='space-y-5'>
						<h2 className='text-lg font-semibold tracking-tight'>
							What happens after you submit
						</h2>
						<ol className='space-y-4'>
							{afterSubmission.map((step, index) => (
								<li
									key={step.title}
									className='flex gap-4'>
									<span className='flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-accent/60 text-primary'>
										<step.icon
											className='size-4'
											aria-hidden
										/>
									</span>
									<div>
										<h3 className='text-sm font-medium'>
											<span className='font-mono text-xs text-primary'>
												0{index + 1}
											</span>{' '}
											{step.title}
										</h3>
										<p className='mt-1 text-sm leading-6 text-muted-foreground'>
											{step.description}
										</p>
									</div>
								</li>
							))}
						</ol>
					</section>

					<section className='surface-elevated rounded-2xl p-6'>
						<h2 className='flex items-center gap-2 text-sm font-semibold tracking-tight'>
							<ClipboardCheckIcon
								className='size-4 text-primary'
								aria-hidden
							/>
							What the audit looks for
						</h2>
						<ul className='mt-4 space-y-2.5 text-sm leading-6 text-muted-foreground'>
							{auditLooksFor.map((item) => (
								<li
									key={item}
									className='flex items-start gap-3'>
									<span
										aria-hidden
										className='mt-2.5 size-1 shrink-0 rounded-full bg-primary/70'
									/>
									{item}
								</li>
							))}
						</ul>
					</section>

					<section className='space-y-3'>
						<h2 className='text-sm font-semibold tracking-tight'>
							Who the audit is for
						</h2>
						<ul className='space-y-2.5 text-sm leading-6 text-muted-foreground'>
							{whoItsFor.map((item) => (
								<li
									key={item}
									className='flex items-start gap-3'>
									<span
										aria-hidden
										className='mt-2.5 size-1 shrink-0 rounded-full bg-primary/70'
									/>
									{item}
								</li>
							))}
						</ul>
					</section>
				</aside>
			</SectionWrapper>

			<SectionWrapper
				variant='tinted'
				spacing='compact'>
				<SectionHeading
					eyebrow='Why audit first'
					title='Because building the wrong system costs more than diagnosing the right one.'
					description='Most failed platform projects fail at scoping, not development. The audit forces clarity on workflows, roles, and priorities before a line of code is written — which is why every Luxa engagement starts here.'
				/>
			</SectionWrapper>
		</>
	);
}
