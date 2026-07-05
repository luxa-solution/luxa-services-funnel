'use client';

import * as React from 'react';
import {
	ArrowRightIcon,
	CalendarClockIcon,
	CheckCircle2Icon,
	MailIcon,
	ShieldCheckIcon,
	SparklesIcon,
} from 'lucide-react';

import { Container } from '@/components/marketing/container';
import { DashboardMockupFrame } from '@/components/marketing/dashboard-mockup-frame';
import { Eyebrow } from '@/components/marketing/section-heading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { mailtoHref, site } from '@/data/site';

type HeroSectionProps = {
	eyebrow?: string;
	/** Accepts markup so a single word can carry the serif accent. */
	title: React.ReactNode;
	description: string;
};

export function HeroSection({ eyebrow, title, description }: HeroSectionProps) {
	const [name, setName] = React.useState('');
	const [email, setEmail] = React.useState('');
	const [company, setCompany] = React.useState('');
	const [need, setNeed] = React.useState('');
	const [isSubmitted, setIsSubmitted] = React.useState(false);
	const [error, setError] = React.useState('');

	function handleHeroSubmit(e: React.FormEvent) {
		e.preventDefault();
		if (!name.trim() || !email.trim() || !company.trim() || !need) {
			setError('Please complete all fields to map your system.');
			return;
		}
		if (!/^\S+@\S+\.\S+$/.test(email)) {
			setError('Mind checking your email address? It looks incomplete.');
			return;
		}
		setError('');
		setIsSubmitted(true);
	}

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
			<Container className='relative grid items-center gap-12 py-16 md:py-20 lg:grid-cols-[minmax(0,10fr)_minmax(0,9fr)] lg:gap-16 lg:py-24'>
				{/* Left column - Value proposition */}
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

					{/* Trust and positioning line */}
					<div className='animate-rise animate-rise-delay-3 flex items-center gap-2 text-xs font-medium tracking-wide text-secondary-foreground/80 uppercase'>
						<SparklesIcon className='size-3.5 text-primary' />
						<span>
							Enterprise class.{' '}
							<span className='serif-accent lowercase text-primary text-sm font-semibold'>
								bespoke
							</span>{' '}
							systems for serious teams.
						</span>
					</div>

					{/* Direct conversion actions */}
					<div className='animate-rise animate-rise-delay-3 mt-2 flex flex-col gap-4 border-t border-border/40 pt-4 sm:flex-row sm:items-center sm:gap-6'>
						<Button
							size='lg'
							variant='outline'
							className='h-11 px-6 text-sm font-medium hover:border-primary/40'
							render={
								<a
									href={site.contact.calendlyUrl}
									target='_blank'
									rel='noopener noreferrer'
								/>
							}>
							<CalendarClockIcon
								data-icon='inline-start'
								className='mr-1.5 size-4 text-primary'
							/>
							Schedule a Call
						</Button>
						<a
							href={mailtoHref}
							className='inline-flex w-fit items-center gap-2 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50'>
							<MailIcon
								className='size-4 text-primary'
								aria-hidden
							/>
							Email Luxa: {site.contact.email}
						</a>
					</div>
				</div>

				{/* Right column - Premium Form Card with background mockup */}
				<div className='relative animate-rise animate-rise-delay-2 flex justify-center lg:justify-end'>
					{/* Blurred mockup atmosphere layered behind the form card */}
					<div
						aria-hidden
						className='pointer-events-none absolute -right-12 top-6 hidden h-[110%] w-[110%] select-none opacity-[0.14] blur-sm transition-opacity duration-300 lg:block'>
						<DashboardMockupFrame className='scale-90 object-cover' />
					</div>

					<div className='relative w-full max-w-[26rem] shadow-2xl'>
						{/* Background decorative glow */}
						<div className='absolute -inset-0.5 rounded-2xl bg-linear-to-r from-primary/25 to-accent-violet/25 opacity-50 blur-sm' />

						{/* Liquid-glass form block */}
						<div className='relative surface-liquid-glass rounded-2xl border border-primary/20 p-6 md:p-8'>
							{!isSubmitted ? (
								<form
									onSubmit={handleHeroSubmit}
									noValidate
									className='space-y-4'>
									<div className='space-y-1.5'>
										<h2 className='text-xl font-semibold tracking-tight text-foreground'>
											Map Your System
										</h2>
										<p className='text-xs text-muted-foreground'>
											Get your custom architecture built by design.
										</p>
									</div>

									<div className='space-y-3.5 pt-2'>
										<div className='space-y-1'>
											<Label
												htmlFor='hero-name'
												className='text-xs font-semibold tracking-wide uppercase text-muted-foreground/85'>
												Your name
											</Label>
											<Input
												id='hero-name'
												placeholder='Alex Rivera'
												value={name}
												onChange={(e) => {
													setName(e.target.value);
													setError('');
												}}
												required
												className='h-10 bg-background/50 border-border/80 text-sm focus-visible:border-primary/50'
											/>
										</div>

										<div className='space-y-1'>
											<Label
												htmlFor='hero-email'
												className='text-xs font-semibold tracking-wide uppercase text-muted-foreground/85'>
												Work email
											</Label>
											<Input
												id='hero-email'
												type='email'
												placeholder='alex@company.com'
												value={email}
												onChange={(e) => {
													setEmail(e.target.value);
													setError('');
												}}
												required
												className='h-10 bg-background/50 border-border/80 text-sm focus-visible:border-primary/50'
											/>
										</div>

										<div className='space-y-1'>
											<Label
												htmlFor='hero-company'
												className='text-xs font-semibold tracking-wide uppercase text-muted-foreground/85'>
												Company or project
											</Label>
											<Input
												id='hero-company'
												placeholder='Acme Corp'
												value={company}
												onChange={(e) => {
													setCompany(e.target.value);
													setError('');
												}}
												required
												className='h-10 bg-background/50 border-border/80 text-sm focus-visible:border-primary/50'
											/>
										</div>

										<div className='space-y-1'>
											<Label
												htmlFor='hero-need'
												className='text-xs font-semibold tracking-wide uppercase text-muted-foreground/85'>
												What do you need?
											</Label>
											<select
												id='hero-need'
												value={need}
												onChange={(e) => {
													setNeed(e.target.value);
													setError('');
												}}
												className='flex h-10 w-full rounded-lg border border-input bg-background/50 px-3 text-sm text-foreground transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 outline-none'
												required>
												<option
													value=''
													disabled
													className='bg-[#0c1220] text-muted-foreground'>
													Select your system...
												</option>
												<option
													value='LMS'
													className='bg-[#0c1220] text-foreground'>
													Custom LMS / learning platform
												</option>
												<option
													value='Dashboard'
													className='bg-[#0c1220] text-foreground'>
													Operations / Business Dashboard
												</option>
												<option
													value='Internal Tool'
													className='bg-[#0c1220] text-foreground'>
													Internal Tool / Workflow System
												</option>
												<option
													value='SaaS Portal'
													className='bg-[#0c1220] text-foreground'>
													SaaS Portal / web platform
												</option>
												<option
													value='Rebuild'
													className='bg-[#0c1220] text-foreground'>
													Rebuilding an existing system
												</option>
											</select>
										</div>
									</div>

									{error ? (
										<p
											className='text-xs text-destructive pt-1'
											aria-live='polite'>
											{error}
										</p>
									) : null}

									<Button
										type='submit'
										className='h-11 w-full text-sm font-semibold shadow-[0_0_24px_-6px_rgba(56,189,248,0.4)] mt-4 bg-primary hover:bg-primary/90 text-primary-foreground'>
										Map My System
										<ArrowRightIcon
											data-icon='inline-end'
											className='ml-1 size-4'
										/>
									</Button>
								</form>
							) : (
								<div className='flex flex-col items-center text-center py-6 px-2 animate-step-in'>
									<span className='flex size-14 items-center justify-center rounded-full bg-accent-teal/15 text-accent-teal ring-4 ring-accent-teal/5'>
										<CheckCircle2Icon className='size-7' />
									</span>
									<h3 className='mt-5 text-lg font-semibold tracking-tight text-foreground'>
										System mapping started
									</h3>
									<p className='mt-2.5 text-xs text-balance leading-relaxed text-muted-foreground'>
										We&apos;ve received your parameters. To accelerate your
										audit, book a direct operational workspace review session
										below.
									</p>
									<div className='mt-6 flex flex-col gap-2.5 w-full'>
										<Button
											className='h-11 w-full text-sm font-semibold shadow-[0_0_20px_-6px_rgba(56,189,248,0.3)] bg-primary text-primary-foreground hover:bg-primary/90'
											render={
												<a
													href={site.contact.calendlyUrl}
													target='_blank'
													rel='noopener noreferrer'
												/>
											}>
											<CalendarClockIcon
												data-icon='inline-start'
												className='mr-1.5 size-4'
											/>
											Schedule Audit Call
										</Button>
										<Button
											variant='outline'
											className='h-11 w-full text-sm font-medium'
											render={<a href={mailtoHref} />}>
											<MailIcon
												data-icon='inline-start'
												className='mr-1.5 size-4 text-primary'
											/>
											Email Luxa Directly
										</Button>
									</div>
									<p className='mt-4 text-[10px] text-muted-foreground tracking-wide uppercase'>
										Replies within one business day
									</p>
								</div>
							)}
						</div>

						{/* Floating subtle overlay proof marker below the form (desktop matching) */}
						<div className='absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-full border border-border/80 bg-background/80 px-3 py-1.5 backdrop-blur-md sm:flex shadow-lg'>
							<ShieldCheckIcon className='size-3.5 text-accent-teal' />
							<span className='text-[10px] font-semibold tracking-wide text-secondary-foreground'>
								Role-based admin access
							</span>
						</div>
					</div>
				</div>
			</Container>
		</header>
	);
}
