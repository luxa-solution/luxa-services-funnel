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
import { auditPageCopy } from '@/data/localized';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
	title: 'Platform Audit',
	description:
		'Request a Luxa Platform Audit, a structured review of your workflows, tools, and platform gaps that produces a clear build recommendation before any commitment.',
};

const afterSubmissionIcons = [FileSearchIcon, MessagesSquareIcon, CompassIcon];

export default async function AuditPage() {
	const locale = await getServerLocale();
	const copy = auditPageCopy[locale];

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
					<Eyebrow>{copy.hero.eyebrow}</Eyebrow>
					<h1 className='max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-5xl'>
						{copy.hero.title}
					</h1>
					<p className='max-w-2xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8'>
						{copy.hero.description}
					</p>
					<p className='text-sm font-medium text-secondary-foreground'>
						{copy.hero.note}
					</p>
				</Container>
			</header>

			<SectionWrapper className='grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16'>
				<div>
					<h2 className='sr-only'>{copy.formTitle}</h2>
					<AuditForm />
				</div>

				<aside className='space-y-10 lg:pt-2'>
					<section className='space-y-5'>
						<h2 className='text-lg font-semibold tracking-tight'>
							{copy.afterTitle}
						</h2>
						<ol className='space-y-4'>
							{copy.afterSubmission.map((step, index) => {
								const Icon = afterSubmissionIcons[index] ?? FileSearchIcon;
								return (
								<li
									key={step.title}
									className='flex gap-4'>
									<span className='flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-accent/60 text-primary'>
										<Icon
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
								);
							})}
						</ol>
					</section>

					<section className='surface-elevated rounded-2xl p-6'>
						<h2 className='flex items-center gap-2 text-sm font-semibold tracking-tight'>
							<ClipboardCheckIcon
								className='size-4 text-primary'
								aria-hidden
							/>
							{copy.looksForTitle}
						</h2>
						<ul className='mt-4 space-y-2.5 text-sm leading-6 text-muted-foreground'>
							{copy.looksFor.map((item) => (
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
							{copy.whoTitle}
						</h2>
						<ul className='space-y-2.5 text-sm leading-6 text-muted-foreground'>
							{copy.who.map((item) => (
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
					eyebrow={copy.why.eyebrow}
					title={copy.why.title}
					description={copy.why.description}
				/>
			</SectionWrapper>
		</>
	);
}
