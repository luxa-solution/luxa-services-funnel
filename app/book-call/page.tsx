import type { Metadata } from 'next';
import Link from 'next/link';
import {
	ArrowRightIcon,
	CalendarClockIcon,
	CheckIcon,
	MailIcon,
} from 'lucide-react';

import { Container } from '@/components/marketing/container';
import { Eyebrow } from '@/components/marketing/section-heading';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { Button } from '@/components/ui/button';
import { mailtoHref, site } from '@/data/site';

export const metadata: Metadata = {
	title: 'Book a Call',
	description:
		'Book your Luxa Platform Audit call — a focused working session on your workflows, platform gaps, and the right build plan.',
};

const callCovers = [
	'Your current workflow — how work actually moves through your team today',
	'Where tools, spreadsheets, and manual steps are creating friction or risk',
	'The roles and permissions your system needs to support',
	'What a right-sized build plan looks like, including honest scope guidance',
];

const goodFit = [
	'You have a real operational or platform problem, not just an idea',
	"You're the decision maker, or you're preparing the case for one",
	'You want a system matched to your workflow — not another template',
];

export default function BookCallPage() {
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
					<Eyebrow>Book your audit call</Eyebrow>
					<h1 className='max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-5xl'>
						One focused call. A clear platform plan.
					</h1>
					<p className='max-w-2xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8'>
						The audit call is a working session, not a pitch. You bring the
						workflow problem — we bring the questions that turn it into a build
						recommendation.
					</p>
				</Container>
			</header>

			<SectionWrapper className='grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16'>
				<div className='space-y-10'>
					<section className='space-y-4'>
						<h2 className='text-xl font-semibold tracking-tight md:text-2xl'>
							What the call covers
						</h2>
						<ul className='space-y-3'>
							{callCovers.map((item) => (
								<li
									key={item}
									className='flex items-start gap-3 leading-7'>
									<CheckIcon
										className='mt-1.5 size-4 shrink-0 text-accent-teal'
										aria-hidden
									/>
									{item}
								</li>
							))}
						</ul>
					</section>

					<section className='space-y-4'>
						<h2 className='text-xl font-semibold tracking-tight md:text-2xl'>
							You&apos;re a good fit if
						</h2>
						<ul className='space-y-3'>
							{goodFit.map((item) => (
								<li
									key={item}
									className='flex items-start gap-3 leading-7 text-muted-foreground'>
									<span
										aria-hidden
										className='mt-3 size-1.5 shrink-0 rounded-full bg-primary'
									/>
									{item}
								</li>
							))}
						</ul>
					</section>

					<section className='surface-elevated rounded-2xl p-6'>
						<h2 className='text-sm font-semibold tracking-tight'>
							Haven&apos;t submitted the audit form yet?
						</h2>
						<p className='mt-2 text-sm leading-6 text-muted-foreground'>
							Start there — it gives us the context to make the call productive
							from the first minute.
						</p>
						<Button
							variant='outline'
							className='mt-4 h-10'
							render={<Link href='/audit' />}>
							Go to the audit form
							<ArrowRightIcon aria-hidden />
						</Button>
					</section>
				</div>

				{/* TODO(scheduling): replace the external Calendly link with an embedded
				    calendar (Cal.com/Calendly embed) once the backend phase begins. */}
				<aside className='gradient-border-panel surface-liquid-glass h-fit rounded-2xl p-8 text-center lg:sticky lg:top-24'>
					<span className='mx-auto flex size-12 items-center justify-center rounded-xl border border-primary/25 bg-accent/60 text-primary'>
						<CalendarClockIcon
							className='size-5'
							aria-hidden
						/>
					</span>
					<h2 className='mt-5 text-lg font-semibold tracking-tight'>
						Choose a time
					</h2>
					<p className='mt-2 text-sm leading-6 text-muted-foreground'>
						Pick a slot that works for you, or email us and we&apos;ll
						coordinate directly. Either way, you&apos;ll get a confirmation and
						a short prep note.
					</p>
					<div className='mt-6 flex flex-col gap-3'>
						<Button
							className='h-11 w-full shadow-[0_0_24px_-8px_var(--color-primary)]'
							render={
								<a
									href={site.contact.calendlyUrl}
									target='_blank'
									rel='noopener noreferrer'
								/>
							}>
							Schedule the audit call
							<ArrowRightIcon aria-hidden />
						</Button>
						<Button
							variant='outline'
							className='h-11 w-full'
							render={<a href={mailtoHref} />}>
							<MailIcon aria-hidden />
							Email {site.contact.email}
						</Button>
					</div>
					<p className='mt-4 text-xs text-muted-foreground'>
						No pitch, no obligation — a working session on your system.
					</p>
				</aside>
			</SectionWrapper>
		</>
	);
}
