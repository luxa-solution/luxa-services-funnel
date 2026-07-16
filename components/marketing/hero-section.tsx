'use client';

import * as React from 'react';
import Image from 'next/image';
import {
	ArrowRightIcon,
	Building2Icon,
	CalendarClockIcon,
	CheckCircle2Icon,
	ClipboardCheckIcon,
	LoaderCircleIcon,
	MailIcon,
	SparklesIcon,
} from 'lucide-react';

import { submitLead } from '@/app/actions/submit-lead';
import { Container } from '@/components/marketing/container';
import { Eyebrow } from '@/components/marketing/section-heading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { heroFormCopy } from '@/data/localized';
import { mailtoHref, site } from '@/data/site';
import { useLocale } from '@/lib/locale-context';
import { useTheme } from '@/lib/theme-context';
import { getAnalyticsContext } from '@/lib/analytics/context';
import { trackAnalyticsEvent } from '@/lib/analytics/client';
import { readAttribution } from '@/lib/analytics/attribution';

type HeroSectionProps = {
	eyebrow?: string;
	/** Accepts markup so a single word can carry the serif accent. */
	title: React.ReactNode;
	description: string;
};

export function HeroSection({ eyebrow, title, description }: HeroSectionProps) {
	const { locale } = useLocale();
	const { resolvedTheme } = useTheme();
	const copy = heroFormCopy[locale];
	const [name, setName] = React.useState('');
	const [email, setEmail] = React.useState('');
	const [company, setCompany] = React.useState('');
	const [need, setNeed] = React.useState('');
	const [isSubmitted, setIsSubmitted] = React.useState(false);
	const [isSubmitting, setIsSubmitting] = React.useState(false);
	const [error, setError] = React.useState('');
	const formRef = React.useRef<HTMLFormElement>(null);
	const startedRef = React.useRef(false);
	const idempotencyKeyRef = React.useRef<string | null>(null);
	const analytics = () => getAnalyticsContext(locale, resolvedTheme);

	function startForm() {
		if (startedRef.current) return;
		startedRef.current = true;
		trackAnalyticsEvent(
			'lead_form_started',
			{ ...analytics(), form: 'quick_start' },
			{ dedupeKey: 'quick_start' },
		);
	}

	async function handleHeroSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		if (isSubmitting) return;
		startForm();
		if (!name.trim() || !email.trim() || !company.trim() || !need) {
			trackAnalyticsEvent('lead_form_validation_failed', {
				...analytics(),
				form: 'quick_start',
				step: 1,
				step_name: 'quick_start',
				reason: 'required',
			});
			setError(copy.errorRequired);
			window.requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(':invalid')?.focus());
			return;
		}
		if (!/^\S+@\S+\.\S+$/.test(email)) {
			trackAnalyticsEvent('lead_form_validation_failed', {
				...analytics(),
				form: 'quick_start',
				step: 1,
				step_name: 'quick_start',
				reason: 'email',
			});
			setError(copy.errorEmail);
			window.requestAnimationFrame(() => document.getElementById('hero-email')?.focus());
			return;
		}

		const formData = new FormData(e.currentTarget);
		idempotencyKeyRef.current ??= crypto.randomUUID();
		setError('');
		setIsSubmitting(true);
		try {
			const result = await submitLead({
				idempotencyKey: idempotencyKeyRef.current,
				formType: 'quick_start',
				locale,
				pathname: window.location.pathname,
				attribution: readAttribution(),
				honeypot: String(formData.get('fax_number') ?? ''),
				fullName: name,
				email,
				company,
				projectType: need,
			});

			if (!result.success) {
				setError(
					result.code === 'rate_limited'
						? copy.errorRateLimited
						: copy.errorSubmit,
				);
				return;
			}

			trackAnalyticsEvent(
				'lead_form_step_completed',
				{
					...analytics(),
					form: 'quick_start',
					step: 1,
					step_name: 'quick_start',
				},
				{ dedupeKey: 'quick_start:1' },
			);
			trackAnalyticsEvent(
				'lead_form_submitted',
				{
					...analytics(),
					form: 'quick_start',
					submission_id: result.submissionId,
				},
				{ dedupeKey: 'quick_start' },
			);
			setIsSubmitted(true);
		} catch {
			setError(copy.errorSubmit);
		} finally {
			setIsSubmitting(false);
		}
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
			<Container className='relative grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[minmax(0,10fr)_minmax(0,9fr)] lg:gap-16 lg:py-20'>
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

					<div className='animate-rise animate-rise-delay-3 flex items-center gap-2 text-xs font-medium tracking-wide text-secondary-foreground/80 uppercase'>
						<SparklesIcon className='size-3.5 text-primary' />
						<span>
							{copy.taglinePrefix}{' '}
							<span className='serif-accent lowercase text-primary text-sm font-semibold'>
								{copy.taglineAccent}
							</span>{' '}
							{copy.taglineSuffix}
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
								className='me-1.5 size-4 text-primary'
							/>
							{copy.scheduleCall}
						</Button>
						<a
							href={mailtoHref}
							className='inline-flex w-fit items-center gap-2 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50'>
							<MailIcon
								className='size-4 text-primary'
								aria-hidden
							/>
							{copy.emailLuxaWithAddress} {site.contact.email}
						</a>
					</div>
				</div>

				<div className='relative animate-rise animate-rise-delay-2 flex justify-center lg:justify-end'>
					<div
						aria-hidden
						className='pointer-events-none absolute -inset-x-8 -inset-y-6 hidden overflow-hidden rounded-[2rem] opacity-30 blur-md lg:block'>
						<Image
							src='/images/luxa-showcase1.png'
							alt=''
							fill
							sizes='48vw'
							className='scale-105 object-cover object-top saturate-75'
							priority
						/>
						<div className='absolute inset-0 bg-linear-to-br from-background via-background/65 to-background/20' />
					</div>

					<div className='relative w-full max-w-[26rem] shadow-2xl'>
						<div className='absolute -inset-0.5 rounded-2xl bg-linear-to-r from-primary/30 via-accent-violet/25 to-accent-teal/20 opacity-60 blur-sm' />

						<div className='relative surface-liquid-glass rounded-2xl border border-primary/20 p-6 md:p-8'>
							{!isSubmitted ? (
								<form
									ref={formRef}
									onSubmit={handleHeroSubmit}
									onChange={() => {
										startForm();
										setError('');
									}}
									noValidate
									className='space-y-4'>
									<div className='hidden' aria-hidden>
										<label htmlFor='hero-fax-number'>Fax number</label>
										<input
											id='hero-fax-number'
											name='fax_number'
											type='text'
											tabIndex={-1}
											autoComplete='off'
										/>
									</div>
									<div className='space-y-1.5'>
										<p className='serif-accent text-lg text-accent-teal'>
											{copy.privateBuild}
										</p>
										<h2 className='text-xl font-semibold tracking-tight text-foreground'>
											{copy.formTitle}
										</h2>
										<p className='text-xs text-muted-foreground'>
											{copy.formDescription}
										</p>
									</div>

									<div className='space-y-3.5 pt-2'>
										<div className='space-y-1'>
											<Label
												htmlFor='hero-name'
												className='text-xs font-semibold tracking-wide uppercase text-muted-foreground/85'>
												{copy.nameLabel}
											</Label>
											<Input
												id='hero-name'
												placeholder={copy.namePlaceholder}
												value={name}
												maxLength={120}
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
												{copy.emailLabel}
											</Label>
											<Input
												id='hero-email'
												type='email'
												placeholder={copy.emailPlaceholder}
												value={email}
												maxLength={254}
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
												className='flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase text-muted-foreground/85'>
												<Building2Icon
													className='size-3 text-primary'
													aria-hidden
												/>
												{copy.companyLabel}
											</Label>
											<Input
												id='hero-company'
												placeholder={copy.companyPlaceholder}
												value={company}
												maxLength={160}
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
												className='flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase text-muted-foreground/85'>
												<ClipboardCheckIcon
													className='size-3 text-accent-teal'
													aria-hidden
												/>
												{copy.needLabel}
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
													className='bg-popover text-muted-foreground'>
													{copy.needPlaceholder}
												</option>
												{copy.options.map((option) => (
													<option
														key={option.value}
														value={option.value}
														className='bg-popover text-foreground'>
														{option.label}
													</option>
												))}
											</select>
										</div>
									</div>

									{error ? (
										<p
											className='form-error-reveal text-xs text-destructive pt-1'
											aria-live='polite'>
											{error}
										</p>
									) : null}

									<Button
										type='submit'
										disabled={isSubmitting}
										aria-busy={isSubmitting}
										className='h-11 w-full text-sm font-semibold shadow-[0_0_24px_-6px_rgba(56,189,248,0.4)] mt-4 bg-primary hover:bg-primary/90 text-primary-foreground'>
										{isSubmitting ? (
											<LoaderCircleIcon className='animate-spin' aria-hidden />
										) : null}
										{isSubmitting ? copy.submitting : copy.submit}
										{!isSubmitting ? (
											<ArrowRightIcon
												data-icon='inline-end'
												className='rtl-flip ms-1 size-4'
											/>
										) : null}
									</Button>
									<div className='grid gap-2 pt-1 sm:grid-cols-2'>
										<Button
											type='button'
											variant='outline'
											className='h-10 text-xs'
											render={
												<a
													href={site.contact.calendlyUrl}
													target='_blank'
													rel='noopener noreferrer'
												/>
											}>
											<CalendarClockIcon data-icon='inline-start' />
											{copy.scheduleCall}
										</Button>
										<Button
											type='button'
											variant='ghost'
											className='h-10 text-xs text-muted-foreground hover:text-foreground'
											render={<a href={mailtoHref} />}>
											<MailIcon data-icon='inline-start' />
											{copy.emailLuxa}
										</Button>
									</div>
								</form>
							) : (
								<div className='hero-success-reveal flex flex-col items-center text-center py-6 px-2 animate-step-in'>
									<span className='flex size-14 items-center justify-center rounded-full bg-accent-teal/15 text-accent-teal ring-4 ring-accent-teal/5'>
										<CheckCircle2Icon className='size-7' />
									</span>
									<h3 className='mt-5 text-lg font-semibold tracking-tight text-foreground'>
										{copy.successTitle}
									</h3>
									<p className='mt-2.5 text-xs text-balance leading-relaxed text-muted-foreground'>
										{copy.successDescription}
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
												className='me-1.5 size-4'
											/>
											{copy.scheduleCall}
										</Button>
										<Button
											variant='outline'
											className='h-11 w-full text-sm font-medium'
											render={<a href={mailtoHref} />}>
											<MailIcon
												data-icon='inline-start'
												className='me-1.5 size-4 text-primary'
											/>
											{copy.emailDirectly}
										</Button>
										<Button
											variant='ghost'
											className='h-11 w-full text-sm font-medium'
											render={<a href='/audit' />}>
											{copy.continueAudit}
											<ArrowRightIcon
												data-icon='inline-end'
												className='rtl-flip ms-1 size-4'
											/>
										</Button>
									</div>
									<p className='mt-4 text-[10px] text-muted-foreground tracking-wide uppercase'>
										{copy.replyTime}
									</p>
								</div>
							)}
						</div>

						{/* <div className='absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-full border border-border/80 bg-background/80 px-3 py-1.5 backdrop-blur-md sm:flex shadow-lg'>
							<ShieldCheckIcon className='size-3.5 text-accent-teal' />
							<span className='text-[10px] font-semibold tracking-wide text-secondary-foreground'>
								Role-based admin access
							</span>
						</div> */}
					</div>
				</div>
			</Container>
		</header>
	);
}
