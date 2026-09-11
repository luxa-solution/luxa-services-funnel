'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { submitLead } from '@/app/actions/submit-lead';
import { BookingButton } from '@/components/audit/booking';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { enquiryCopy, enquiryProjectTypes } from '@/data/audit';
import {
	publicIcpCategories,
	getPublicIcpCategoryLabel,
	type PublicIcpCategory,
} from '@/data/icp-categories';
import { useLocale } from '@/lib/locale-context';
import { useTheme } from '@/lib/theme-context';
import { getAnalyticsContext } from '@/lib/analytics/context';
import { trackAnalyticsEvent } from '@/lib/analytics/client';
import { readAttribution } from '@/lib/analytics/attribution';

export function AuditForm({ compact = false }: { compact?: boolean }) {
	const { locale } = useLocale();
	const { resolvedTheme } = useTheme();
	const copy = enquiryCopy[locale];
	const id = useId();
	const formType: 'quick_start' | 'platform_audit' = compact
		? 'quick_start'
		: 'platform_audit';
	const [step, setStep] = useState(1);
	const [values, setValues] = useState({
		name: '',
		email: '',
		need: '',
		industry: '',
		note: '',
		company: '',
	});
	const [pending, setPending] = useState(false);
	const [error, setError] = useState('');
	const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
	const [submitted, setSubmitted] = useState(false);
	const form = useRef<HTMLFormElement>(null);
	const heading = useRef<HTMLHeadingElement>(null);
	const started = useRef(false);
	const completed = useRef(false);
	const busy = useRef(false);
	const key = useRef<string | null>(null);
	const context = useRef<ReturnType<typeof getAnalyticsContext>>(null!);
	const currentStep = useRef(step);
	const previousStep = useRef(step);
	useEffect(() => {
		context.current = getAnalyticsContext(locale, resolvedTheme);
		currentStep.current = step;
	}, [locale, resolvedTheme, step]);
	useEffect(() => {
		if (previousStep.current !== step) heading.current?.focus();
		previousStep.current = step;
	}, [step]);
	useEffect(() => {
		function abandon() {
			if (started.current && !completed.current)
				trackAnalyticsEvent(
					'lead_form_abandoned',
					{
						...context.current,
						form: formType,
						step: currentStep.current,
						step_name: compact
							? 'quick_start'
							: currentStep.current === 1
								? 'platform'
								: 'contact',
					},
					{ dedupeKey: id },
				);
		}
		window.addEventListener('pagehide', abandon);
		return () => {
			window.removeEventListener('pagehide', abandon);
			abandon();
		};
	}, [compact, formType, id]);
	function update(field: keyof typeof values, value: string) {
		if (!started.current) {
			started.current = true;
			trackAnalyticsEvent('lead_form_started', {
				...context.current,
				form: formType,
			});
		}
		setValues((current) => ({ ...current, [field]: value }));
		setFieldErrors((current) => ({ ...current, [`${id}-${field}`]: '' }));
		setError('');
	}
	async function send(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (busy.current) return;
		if (!form.current?.reportValidity()) return;
		const properties = {
			...context.current,
			form: formType,
			step,
			step_name: compact
				? ('quick_start' as const)
				: step === 1
					? ('platform' as const)
					: ('contact' as const),
		};
		if (!compact && step === 1) {
			trackAnalyticsEvent('lead_form_step_completed', properties, {
				dedupeKey: `${id}:1`,
			});
			setStep(2);
			return;
		}
		busy.current = true;
		setPending(true);
		setError('');
		key.current ??= crypto.randomUUID();
		const base = {
			idempotencyKey: key.current,
			locale,
			pathname: window.location.pathname,
			attribution: readAttribution(),
			honeypot: String(
				new FormData(event.currentTarget).get('fax_number') ?? '',
			),
			fullName: values.name,
			email: values.email,
			projectType: values.need,
		};
		try {
			const result = await submitLead(
				compact
					? { ...base, formType: 'quick_start' }
					: {
							...base,
							formType: 'platform_audit',
							icp_category: values.industry as PublicIcpCategory,
							company: values.company,
							problems: values.note,
						},
			);
			if (!result.success) {
				setError(result.code === 'rate_limited' ? copy.rateError : copy.error);
				return;
			}
			completed.current = true;
			trackAnalyticsEvent('lead_form_step_completed', properties, {
				dedupeKey: `${id}:${step}`,
			});
			trackAnalyticsEvent(
				'lead_form_submitted',
				{ ...context.current, form: formType },
				{ dedupeKey: id },
			);
			setSubmitted(true);
		} catch {
			setError(copy.error);
		} finally {
			busy.current = false;
			setPending(false);
		}
	}
	const selectClass =
		'min-h-12 w-full border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50';
	const label = (text: string, optional = false) => (
		<>
			{text}{' '}
			<span className='font-normal text-muted-foreground'>
				({optional ? copy.optional : copy.required})
			</span>
		</>
	);
	if (submitted)
		return (
			<div className='border border-border bg-card p-6 md:p-8'>
				<div role='status'>
					<h2 className='text-2xl font-semibold'>{copy.success}</h2>
					<p className='mt-3 leading-7 text-muted-foreground'>
						{copy.successDescription}
					</p>
				</div>
				<BookingButton
					name={values.name}
					email={values.email}
					className='mt-6 h-12 w-full sm:w-auto'
				/>
			</div>
		);
	return (
		<form
			ref={form}
			onSubmit={send}
			className='border border-border bg-card p-5 sm:p-8'
			onInvalidCapture={(event) => {
				const target = event.target as HTMLInputElement;
				setFieldErrors((current) => ({
					...current,
					[target.id]: target.validationMessage,
				}));
				trackAnalyticsEvent('lead_form_validation_failed', {
					...context.current,
					form: formType,
					step,
					step_name: compact
						? 'quick_start'
						: step === 1
							? 'platform'
							: 'contact',
					field_category:
						target.type === 'email' || target.autocomplete === 'name'
							? 'contact'
							: 'platform',
					reason: target.validity.typeMismatch ? 'email' : 'required',
				});
			}}
		>
			{!compact && (
				<div className='mb-7 border-b border-border pb-5'>
					<p className='font-mono text-xs text-primary'>
						{locale === 'ar' ? `الخطوة ${step} من 2` : `Step ${step} of 2`}
					</p>
					<h2
						ref={heading}
						tabIndex={-1}
						className='mt-2 text-2xl font-semibold outline-none'
					>
						{step === 1 ? copy.needs : copy.details}
					</h2>
				</div>
			)}
			<fieldset disabled={pending} className='space-y-5'>
				<div className='hidden' aria-hidden='true'>
					<label htmlFor={`${id}-fax`}>Fax</label>
					<input
						id={`${id}-fax`}
						name='fax_number'
						tabIndex={-1}
						autoComplete='off'
					/>
				</div>
				{(compact || step === 1) && (
					<>
						<div className='space-y-2'>
							<Label htmlFor={`${id}-need`}>{label(copy.need)}</Label>
							<select
								id={`${id}-need`}
								aria-invalid={Boolean(fieldErrors[`${id}-need`])}
								aria-describedby={`${id}-need-error`}
								value={values.need}
								onChange={(event) => update('need', event.target.value)}
								required
								className={selectClass}
							>
								<option value='' disabled>
									{copy.choose}
								</option>
								{enquiryProjectTypes.map((value, index) => (
									<option key={value} value={value}>
										{copy.options[index]}
									</option>
								))}
							</select>
							<p
								id={`${id}-need-error`}
								className='text-sm text-destructive'
								aria-live='polite'
							>
								{fieldErrors[`${id}-need`]}
							</p>
						</div>
						{!compact && (
							<>
								<div className='space-y-2'>
									<Label htmlFor={`${id}-industry`}>
										{label(copy.industry)}
									</Label>
									<select
										id={`${id}-industry`}
										aria-invalid={Boolean(fieldErrors[`${id}-industry`])}
										aria-describedby={`${id}-industry-error`}
										required
										value={values.industry}
										onChange={(event) => update('industry', event.target.value)}
										className={selectClass}
									>
										<option value='' disabled>
											{copy.choose}
										</option>
										{publicIcpCategories.map((category) => (
											<option key={category.value} value={category.value}>
												{getPublicIcpCategoryLabel(category.value, locale)}
											</option>
										))}
									</select>
									<p
										id={`${id}-industry-error`}
										className='text-sm text-destructive'
										aria-live='polite'
									>
										{fieldErrors[`${id}-industry`]}
									</p>
								</div>
								<div className='space-y-2'>
									<Label htmlFor={`${id}-note`}>{label(copy.note, true)}</Label>
									<Textarea
										id={`${id}-note`}
										aria-invalid={Boolean(fieldErrors[`${id}-note`])}
										aria-describedby={`${id}-hint ${id}-note-error`}
										value={values.note}
										onChange={(event) => update('note', event.target.value)}
										rows={3}
										maxLength={1000}
									/>
									<p
										id={`${id}-note-error`}
										className='text-sm text-destructive'
										aria-live='polite'
									>
										{fieldErrors[`${id}-note`]}
									</p>
									<p
										id={`${id}-hint`}
										className='text-xs leading-5 text-muted-foreground'
									>
										{copy.noteHint}
									</p>
								</div>
							</>
						)}
					</>
				)}
				{(compact || step === 2) && (
					<>
						<div className='space-y-2'>
							<Label htmlFor={`${id}-name`}>{label(copy.name)}</Label>
							<Input
								id={`${id}-name`}
								aria-invalid={Boolean(fieldErrors[`${id}-name`])}
								aria-describedby={`${id}-name-error`}
								autoComplete='name'
								required
								pattern={'.*\\S.*'}
								maxLength={120}
								value={values.name}
								onChange={(event) => update('name', event.target.value)}
								className='h-12'
							/>
							<p
								id={`${id}-name-error`}
								className='text-sm text-destructive'
								aria-live='polite'
							>
								{fieldErrors[`${id}-name`]}
							</p>
						</div>
						<div className='space-y-2'>
							<Label htmlFor={`${id}-email`}>{label(copy.email)}</Label>
							<Input
								id={`${id}-email`}
								aria-invalid={Boolean(fieldErrors[`${id}-email`])}
								aria-describedby={`${id}-email-error`}
								type='email'
								autoComplete='email'
								required
								maxLength={254}
								value={values.email}
								onChange={(event) => update('email', event.target.value)}
								className='h-12'
							/>
							<p
								id={`${id}-email-error`}
								className='text-sm text-destructive'
								aria-live='polite'
							>
								{fieldErrors[`${id}-email`]}
							</p>
						</div>
						{!compact && (
							<div className='space-y-2'>
								<Label htmlFor={`${id}-company`}>
									{label(copy.company, true)}
								</Label>
								<Input
									id={`${id}-company`}
									aria-invalid={Boolean(fieldErrors[`${id}-company`])}
									aria-describedby={`${id}-company-error`}
									autoComplete='organization'
									maxLength={160}
									value={values.company}
									onChange={(event) => update('company', event.target.value)}
									className='h-12'
								/>
								<p
									id={`${id}-company-error`}
									className='text-sm text-destructive'
									aria-live='polite'
								>
									{fieldErrors[`${id}-company`]}
								</p>
							</div>
						)}
					</>
				)}
				{error && (
					<p role='alert' className='text-sm leading-6 text-destructive'>
						{error}
					</p>
				)}
				<div className='flex flex-wrap gap-3 border-t border-border pt-5'>
					{!compact && step === 2 && (
						<Button
							type='button'
							variant='outline'
							className='h-12'
							onClick={() => {
								trackAnalyticsEvent('lead_form_step_back', {
									...context.current,
									form: formType,
									step,
									step_name: 'contact',
								});
								setError('');
								setStep(1);
							}}
						>
							{copy.back}
						</Button>
					)}
					<Button type='submit' className='h-12 flex-1' aria-busy={pending}>
						{pending
							? copy.submitting
							: !compact && step === 1
								? copy.next
								: copy.submit}
					</Button>
				</div>
			</fieldset>
			<p className='mt-4 text-xs leading-5 text-muted-foreground'>
				{copy.privacy}
			</p>
			{error && <BookingButton className='mt-4' />}
		</form>
	);
}
