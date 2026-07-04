import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
	ArrowRightIcon,
	CalendarClockIcon,
	CheckCircle2Icon,
	MailIcon,
	ShieldCheckIcon,
} from 'lucide-react';

import { Container } from '@/components/marketing/container';
import { Eyebrow } from '@/components/marketing/section-heading';
import { FloatingGlassPanel, GlassCard } from '@/components/marketing/surfaces';
import { Button } from '@/components/ui/button';
import { mailtoHref, site } from '@/data/site';

type HeroSectionProps = {
	eyebrow?: string;
	/** Accepts markup so a single word can carry the serif accent. */
	title: ReactNode;
	description: string;
};

export function HeroSection({ eyebrow, title, description }: HeroSectionProps) {
	return (
		<header className='relative overflow-hidden border-b border-border/60 bg-hero-glow'>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-0 bg-grid-lines mask-fade-radial'
			/>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent'
			/>
			<Container className='relative grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[minmax(0,10fr)_minmax(0,9fr)] lg:gap-16 lg:py-28'>
				<div className='flex flex-col gap-6'>
					{eyebrow ? (
						<div className='animate-rise'>
							<Eyebrow>{eyebrow}</Eyebrow>
						</div>
					) : null}
					<h1 className='animate-rise animate-rise-delay-1 text-4xl font-semibold tracking-tight text-balance md:text-5xl md:leading-[1.08] xl:text-6xl'>
						{title}
					</h1>
					<p className='animate-rise animate-rise-delay-2 max-w-xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8'>
						{description}
					</p>
					<div className='animate-rise animate-rise-delay-3 flex flex-col gap-4'>
						<div className='mt-2 flex flex-col gap-3 sm:flex-row sm:items-center'>
							<Button
								size='lg'
								className='h-11 px-6 text-sm font-semibold shadow-[0_0_24px_-6px_rgba(56,189,248,0.5)]'
								render={<Link href={site.primaryCTA.href} />}>
								{site.primaryCTA.label}
								<ArrowRightIcon data-icon='inline-end' />
							</Button>
							<Button
								size='lg'
								variant='outline'
								className='h-11 px-6 text-sm font-medium'
								render={
									<a
										href={site.contact.calendlyUrl}
										target='_blank'
										rel='noopener noreferrer'
									/>
								}>
								<CalendarClockIcon data-icon='inline-start' />
								Schedule a Call
							</Button>
						</div>
						<a
							href={mailtoHref}
							className='inline-flex w-fit items-center gap-2 rounded-md text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50'>
							<MailIcon
								className='size-4'
								aria-hidden
							/>
							Prefer email? {site.contact.email}
						</a>
					</div>
				</div>

				{/* Real product evidence — a Luxa-built admin platform */}
				<div className='animate-rise animate-rise-delay-2 relative'>
					<div
						aria-hidden
						className='absolute -inset-10 rounded-[2.5rem] bg-[radial-gradient(60%_60%_at_60%_30%,rgba(56,189,248,0.14),transparent_70%),radial-gradient(50%_50%_at_20%_80%,rgba(99,102,241,0.12),transparent_70%)] blur-2xl'
					/>
					<figure className='surface-glass relative overflow-hidden rounded-2xl border-border/70 p-1.5'>
						<div className='relative overflow-hidden rounded-xl'>
							<Image
								src='/images/luxa-showcase1.png'
								alt='Admin dashboard from an operations platform designed and built by Luxa'
								width={1920}
								height={1440}
								priority
								sizes='(max-width: 1024px) 100vw, 45vw'
								className='h-auto w-full object-cover'
							/>
							<div
								aria-hidden
								className='pointer-events-none absolute inset-0 bg-linear-to-t from-background/70 via-transparent to-transparent'
							/>
						</div>
						<figcaption className='pointer-events-none absolute bottom-4 left-4 rounded-full border border-border/60 bg-background/70 px-3 py-1 text-[11px] font-medium text-secondary-foreground backdrop-blur-sm'>
							Operations platform — designed &amp; built by Luxa
						</figcaption>
					</figure>

					{/* Floating glass accents */}
					<FloatingGlassPanel
						aria-hidden
						className='absolute -top-5 -right-3 hidden items-center gap-2.5 rounded-xl px-3.5 py-2.5 md:flex'>
						<span className='flex size-7 items-center justify-center rounded-lg bg-accent-teal/15 text-accent-teal'>
							<CheckCircle2Icon className='size-3.5' />
						</span>
						<div className='text-[11px] leading-tight'>
							<p className='font-semibold text-foreground'>Approval logged</p>
							<p className='text-muted-foreground'>Audit trail updated</p>
						</div>
					</FloatingGlassPanel>
					<GlassCard
						aria-hidden
						className='absolute -bottom-4 left-6 hidden items-center gap-2 rounded-full px-3 py-1.5 md:flex'>
						<ShieldCheckIcon className='size-3.5 text-accent-violet' />
						<span className='text-[10px] font-semibold tracking-wide text-secondary-foreground'>
							Role-based access
						</span>
					</GlassCard>
				</div>
			</Container>
		</header>
	);
}
