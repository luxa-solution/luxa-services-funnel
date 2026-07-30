'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
	ArrowRightIcon,
	CheckIcon,
	LoaderCircleIcon,
	LockKeyholeIcon,
} from 'lucide-react';

import { Container } from '@/components/marketing/container';
import { Eyebrow } from '@/components/marketing/section-heading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { funnelCopy } from '@/data/funnel';
import { heroFormCopy, localizedSite } from '@/data/localized';
import { getAnalyticsContext } from '@/lib/analytics/context';
import { trackAnalyticsEvent } from '@/lib/analytics/client';
import type { Locale } from '@/lib/locale';
import { useTheme } from '@/lib/theme-context';
import {
	homepageProjectTypes,
	saveHomepageAuditDraft,
} from '@/lib/leads/audit-draft';

type HeroSectionProps = {
	eyebrow?: string;
	title: React.ReactNode;
	description: string;
	locale: Locale;
};

export function HeroSection({
	eyebrow,
	title,
	description,
	locale,
}: HeroSectionProps) {
	const router = useRouter();
	const { resolvedTheme } = useTheme();
	const formCopy = heroFormCopy[locale];
	const auditCopy = funnelCopy[locale].heroAudit;
	const siteCopy = localizedSite[locale];
	const [name, setName] = React.useState('');
	const [email, setEmail] = React.useState('');
	const [company, setCompany] = React.useState('');
	const [need, setNeed] = React.useState('');
	const [isSubmitting, setIsSubmitting] = React.useState(false);
	const [error, setError] = React.useState('');
	const formRef = React.useRef<HTMLFormElement>(null);
	const startedRef = React.useRef(false);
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

	function updateField(update: () => void) {
		update();
		startForm();
		setError('');
	}

	function handleHeroSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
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
			setError(formCopy.errorRequired);
			window.requestAnimationFrame(() =>
				formRef.current?.querySelector<HTMLElement>(':invalid')?.focus(),
			);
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
			setError(formCopy.errorEmail);
			window.requestAnimationFrame(() =>
				document.getElementById('hero-email')?.focus(),
			);
			return;
		}

		setError('');
		setIsSubmitting(true);
		const saved = saveHomepageAuditDraft({
			locale,
			name,
			email,
			company,
			projectType: need as (typeof homepageProjectTypes)[number],
		});

		if (!saved) {
			setError(formCopy.errorSubmit);
			setIsSubmitting(false);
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
		router.push('/audit');
	}

	return (
		<header className='relative isolate overflow-hidden border-b border-border/60 bg-hero-glow'>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-0 bg-grid-lines mask-fade-radial opacity-80'
			/>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-y-0 end-0 hidden w-[42%] border-s border-border/50 bg-card/25 lg:block'
			/>
			<div
				aria-hidden
				className='pointer-events-none absolute end-[38%] top-24 hidden size-20 rotate-45 border border-primary/20 lg:block'
			/>

			<Container className='relative grid items-center gap-14 py-14 md:py-20 lg:grid-cols-[minmax(0,6fr)_minmax(25rem,5fr)] lg:gap-20 lg:py-24'>
				<div className='relative z-10 max-w-3xl'>
					{eyebrow ? (
						<div className='animate-rise'>
							<Eyebrow>{eyebrow}</Eyebrow>
						</div>
					) : null}
					<h1 className='animate-rise animate-rise-delay-1 mt-6 text-[clamp(2.8rem,5.4vw,5.4rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance'>
						{title}
					</h1>
					<p className='animate-rise animate-rise-delay-2 mt-7 max-w-xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8'>
						{description}
					</p>

					<div className='animate-rise animate-rise-delay-3 mt-9 grid max-w-xl gap-px border-y border-border/70 bg-border/70 sm:grid-cols-3'>
						{auditCopy.points.map((point, index) => (
							<div
								key={point}
								className='bg-background/85 px-4 py-4 backdrop-blur-sm'>
								<p className='font-mono text-[10px] text-primary'>
									0{index + 1}
								</p>
								<p className='mt-2 text-xs leading-5 text-secondary-foreground'>
									{point}
								</p>
							</div>
						))}
					</div>

					<Link
						href={siteCopy.secondaryCTA.href}
						className='animate-rise animate-rise-delay-3 mt-6 inline-flex items-center gap-2 rounded-md text-sm font-semibold text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50'>
						{siteCopy.secondaryCTA.label}
						<ArrowRightIcon
							className='rtl-flip size-4'
							aria-hidden
						/>
					</Link>
				</div>

				<div className='animate-rise animate-rise-delay-2 relative z-10'>
					<div
						aria-hidden
						className='absolute -inset-3 translate-x-3 translate-y-3 border border-primary/25'
					/>
					<div className='relative border border-border bg-card shadow-[0_28px_90px_-42px_color-mix(in_oklch,var(--foreground)_45%,transparent)]'>
						<div className='flex items-center justify-between border-b border-border/70 px-5 py-4'>
							<div className='flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-secondary-foreground uppercase'>
								<LockKeyholeIcon
									className='size-3.5 text-primary'
									aria-hidden
								/>
								{formCopy.privateBuild}
							</div>
							<span className='font-mono text-[10px] text-muted-foreground'>
								AUDIT / 01
							</span>
						</div>

						<form
							ref={formRef}
							onSubmit={handleHeroSubmit}
							noValidate
							className='p-5 md:p-7'>
							<div>
								<h2 className='text-2xl font-semibold tracking-tight'>
									{formCopy.formTitle}
								</h2>
								<p className='mt-2 text-sm leading-6 text-muted-foreground'>
									{formCopy.formDescription}
								</p>
							</div>

							<div className='mt-6 grid gap-4 sm:grid-cols-2'>
								<div className='space-y-1.5'>
									<Label
										htmlFor='hero-name'
										className='text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase'>
										{formCopy.nameLabel}
									</Label>
									<Input
										id='hero-name'
										placeholder={formCopy.namePlaceholder}
										value={name}
										maxLength={120}
										onChange={(event) =>
											updateField(() => setName(event.target.value))
										}
										required
										className='h-11 rounded-none border-x-0 border-t-0 !bg-transparent px-0 focus-visible:ring-0'
									/>
								</div>
								<div className='space-y-1.5'>
									<Label
										htmlFor='hero-email'
										className='text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase'>
										{formCopy.emailLabel}
									</Label>
									<Input
										id='hero-email'
										type='email'
										placeholder={formCopy.emailPlaceholder}
										value={email}
										maxLength={254}
										onChange={(event) =>
											updateField(() => setEmail(event.target.value))
										}
										required
										className='h-11 rounded-none border-x-0 border-t-0 !bg-transparent px-0 focus-visible:ring-0'
									/>
								</div>
								<div className='space-y-1.5 sm:col-span-2'>
									<Label
										htmlFor='hero-company'
										className='text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase'>
										{formCopy.companyLabel}
									</Label>
									<Input
										id='hero-company'
										placeholder={formCopy.companyPlaceholder}
										value={company}
										maxLength={160}
										onChange={(event) =>
											updateField(() => setCompany(event.target.value))
										}
										required
										className='h-11 rounded-none border-x-0 border-t-0 !bg-transparent px-0 focus-visible:ring-0'
									/>
								</div>
								<div className='space-y-1.5 sm:col-span-2'>
									<Label
										htmlFor='hero-need'
										className='text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase'>
										{formCopy.needLabel}
									</Label>
									<select
										id='hero-need'
										value={need}
										onChange={(event) =>
											updateField(() => setNeed(event.target.value))
										}
										className='flex h-11 w-full rounded-none border-x-0 border-t-0 border-b border-input bg-transparent px-0 text-sm text-foreground outline-none transition-colors focus-visible:border-primary'
										required>
										<option
											value=''
											disabled
											className='bg-popover text-muted-foreground'>
											{formCopy.needPlaceholder}
										</option>
										{formCopy.options.map((option) => (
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
									className='mt-4 text-xs leading-5 text-destructive'
									aria-live='polite'>
									{error}
								</p>
							) : null}

							<Button
								type='submit'
								disabled={isSubmitting}
								aria-busy={isSubmitting}
								className='group mt-6 h-12 w-full rounded-none text-sm font-semibold'>
								{isSubmitting ? (
									<LoaderCircleIcon
										className='animate-spin'
										aria-hidden
									/>
								) : (
									<CheckIcon aria-hidden />
								)}
								{isSubmitting ? formCopy.submitting : formCopy.submit}
								{!isSubmitting ? (
									<ArrowRightIcon
										data-icon='inline-end'
										className='rtl-flip ms-auto transition-transform group-hover:translate-x-1'
									/>
								) : null}
							</Button>
						</form>
					</div>
				</div>
			</Container>
		</header>
	);
}
