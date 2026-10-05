'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { ArrowRightIcon, CheckIcon, ShieldCheckIcon } from 'lucide-react';
import { submitLead } from '@/app/actions/submit-lead';
import { AuditSelect } from '@/components/audit/audit-select';
import { BookingButton } from '@/components/audit/booking';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { enquiryCopy, enquiryProjectTypes } from '@/data/audit';
import { quoteCopy } from '@/data/quote';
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
import {
	validateEnquiryFields,
	type EnquiryFields,
	type EnquiryFieldError,
} from '@/lib/leads/enquiry-fields';

export function AuditForm({
	compact: compactProp = false,
	intent,
}: {
	compact?: boolean;
	intent?: 'quote_request';
}) {
	const isQuote = intent === 'quote_request';
	const compact = compactProp || isQuote;
	const { locale } = useLocale();
	const { resolvedTheme } = useTheme();
	const copy = {
		...enquiryCopy[locale],
		...(isQuote ? quoteCopy[locale].form : {}),
	};
	const id = useId();
	const formType = isQuote
		? ('quote_request' as const)
		: compact
			? ('quick_start' as const)
			: ('platform_audit' as const);
	const [step, setStep] = useState(1);
	const [values, setValues] = useState<EnquiryFields>({
		name: '',
		email: '',
		need: '',
		industry: '',
		note: '',
		company: '',
	});
	const [pending, setPending] = useState(false);
	const [error, setError] = useState('');
	const [fieldErrors, setFieldErrors] = useState<
		Partial<Record<keyof EnquiryFields, EnquiryFieldError>>
	>({});
	const [submitted, setSubmitted] = useState(false);
	const heading = useRef<HTMLHeadingElement>(null);
	const successHeading = useRef<HTMLHeadingElement>(null);
	const started = useRef(false);
	const completed = useRef(false);
	const busy = useRef(false);
	const key = useRef<string | null>(null);
	const context = useRef(() => getAnalyticsContext(locale, resolvedTheme));
	const currentStep = useRef(step);
	const previousStep = useRef(step);
	useEffect(() => {
		context.current = () => getAnalyticsContext(locale, resolvedTheme);
		currentStep.current = step;
	}, [locale, resolvedTheme, step]);
	useEffect(() => {
		if (previousStep.current !== step) heading.current?.focus();
		previousStep.current = step;
	}, [step]);
	useEffect(() => {
		if (submitted) successHeading.current?.focus();
	}, [submitted]);
	useEffect(() => {
		function abandon() {
			if (started.current && !completed.current)
				trackAnalyticsEvent(
					'lead_form_abandoned',
					{
						...context.current(),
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
	function start() {
		if (started.current) return;
		started.current = true;
		trackAnalyticsEvent('lead_form_started', {
			...context.current(),
			form: formType,
		});
	}
	function update(field: keyof EnquiryFields, value: string) {
		start();
		setValues((current) => ({ ...current, [field]: value }));
		setFieldErrors((current) => ({ ...current, [field]: undefined }));
		setError('');
	}
	async function send(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (busy.current) return;
		start();
		const properties = {
			...context.current(),
			form: formType,
			step,
			step_name: compact
				? ('quick_start' as const)
				: step === 1
					? ('platform' as const)
					: ('contact' as const),
			industry_segment: values.industry
				? (values.industry as PublicIcpCategory)
				: undefined,
		};
		const invalid = validateEnquiryFields(
			values,
			compact ? 'hero' : step === 1 ? 'needs' : 'contact',
		);
		setFieldErrors(invalid);
		const firstError = Object.keys(invalid)[0] as
			keyof EnquiryFields | undefined;
		if (firstError) {
			trackAnalyticsEvent('lead_form_validation_failed', {
				...properties,
				field_category:
					firstError === 'name' || firstError === 'email'
						? 'contact'
						: 'platform',
				reason: invalid[firstError] === 'email' ? 'email' : 'required',
			});
			window.requestAnimationFrame(() =>
				document.getElementById(`${id}-${firstError}`)?.focus(),
			);
			return;
		}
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
		try {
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
				icp_category: values.industry as PublicIcpCategory,
			};
			const result = await submitLead(
				compact
					? {
							...base,
							formType: 'quick_start',
							...(isQuote
								? { intent: 'quote_request' as const, projectNote: values.note }
								: {}),
						}
					: {
							...base,
							formType: 'platform_audit',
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
				{
					...context.current(),
					form: formType,
					industry_segment: values.industry as PublicIcpCategory,
				},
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
	const inputClass =
		'min-h-12 rounded-none bg-background/70 px-3.5 py-3 text-base transition-colors hover:border-primary/60 md:min-h-12 md:px-3.5 md:py-3 md:text-sm';
	const errorText = (field: keyof EnquiryFields) =>
		fieldErrors[field] === 'email'
			? copy.emailError
			: fieldErrors[field] === 'too_long'
				? copy.tooLongError
				: copy.requiredError;
	function fieldError(field: keyof EnquiryFields) {
		return fieldErrors[field] ? (
			<p
				id={`${id}-${field}-error`}
				className='mt-2 flex gap-1.5 text-xs leading-5 text-destructive'
				role='alert'
			>
				<span aria-hidden>!</span>
				{errorText(field)}
			</p>
		) : null;
	}
	function label(field: keyof EnquiryFields, text: string, optional = false) {
		return (
			<Label
				htmlFor={`${id}-${field}`}
				className='mb-2.5 flex gap-1.5 text-[13px] font-medium'
			>
				{text}
				<span className='font-normal text-muted-foreground'>
					{optional ? `(${copy.optional})` : '*'}
				</span>
			</Label>
		);
	}
	function textField(
		field: 'name' | 'email' | 'company',
		title: string,
		placeholder?: string,
	) {
		return (
			<div className='min-w-0'>
				{label(field, title, field === 'company')}
				<Input
					id={`${id}-${field}`}
					name={field}
					type={field === 'email' ? 'email' : 'text'}
					autoComplete={
						field === 'name'
							? 'name'
							: field === 'email'
								? 'email'
								: 'organization'
					}
					required={field !== 'company'}
					value={values[field]}
					onChange={(event) => update(field, event.target.value)}
					placeholder={placeholder}
					maxLength={field === 'name' ? 120 : field === 'email' ? 254 : 160}
					aria-invalid={Boolean(fieldErrors[field])}
					aria-describedby={
						fieldErrors[field] ? `${id}-${field}-error` : undefined
					}
					className={inputClass}
				/>
				{fieldError(field)}
			</div>
		);
	}
	function selectField(
		field: 'need' | 'industry',
		title: string,
		placeholder: string,
		items: { value: string; label: string }[],
	) {
		return (
			<div className='min-w-0'>
				{label(field, title)}
				<AuditSelect
					id={`${id}-${field}`}
					value={values[field]}
					onValueChange={(value) => update(field, value)}
					items={items}
					placeholder={placeholder}
					disabled={pending}
					invalid={Boolean(fieldErrors[field])}
					describedBy={fieldErrors[field] ? `${id}-${field}-error` : undefined}
				/>
				{fieldError(field)}
			</div>
		);
	}
	const panelClass =
		'relative rounded-none border border-border bg-card p-5 shadow-[0_20px_70px_-40px_var(--brand-dark)] sm:p-8';
	if (submitted)
		return (
			<div className={`${panelClass} flex min-h-96 flex-col justify-center`}>
				<span className='mb-6 flex size-12 items-center justify-center rounded-none border border-primary/25 bg-primary/10 text-brand-readable'>
					<CheckIcon className='size-5' aria-hidden />
				</span>
				<h2
					ref={successHeading}
					tabIndex={-1}
					className='text-3xl leading-tight font-semibold tracking-tight outline-none'
				>
					{copy.success}
				</h2>
				<p className='mt-4 text-sm leading-7 text-muted-foreground'>
					{copy.successDescription}
				</p>
				<BookingButton
					name={values.name}
					email={values.email}
					className='mt-7 min-h-12 w-full rounded-none'
				/>
			</div>
		);
	return (
		<form
			onSubmit={send}
			noValidate
			className={panelClass}
			aria-labelledby={`${id}-title`}
		>
			<div className='mb-6'>
				<p
					aria-live='polite'
					className='mb-3 text-sm font-medium text-muted-foreground'
				>
					{compact
						? copy.heroEyebrow
						: locale === 'ar'
							? `الخطوة ${step} من 2`
							: `Step ${step} of 2`}
				</p>
				<h2
					id={`${id}-title`}
					ref={heading}
					tabIndex={-1}
					className='text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.035em] outline-none'
				>
					{compact ? copy.heroTitle : step === 1 ? copy.needs : copy.details}
				</h2>
				{compact && (
					<p className='mt-3 text-sm leading-6 text-muted-foreground'>
						{copy.heroDescription}
					</p>
				)}
			</div>
			{!compact && (
				<div
					className='mb-6 h-1 bg-muted'
					role='progressbar'
					aria-label={locale === 'ar' ? 'تقدم الاستفسار' : 'Enquiry progress'}
					aria-valuemin={0}
					aria-valuemax={2}
					aria-valuenow={step}
					aria-valuetext={
						locale === 'ar'
							? 'الخطوة ' + step + ' من 2'
							: 'Step ' + step + ' of 2'
					}
				>
					<div
						className='h-full bg-primary'
						style={{ width: (step / 2) * 100 + '%' }}
					/>
				</div>
			)}
			<p className='mb-4 text-xs text-muted-foreground'>
				{locale === 'ar' ? '* حقول مطلوبة' : '* Required fields'}
			</p>
			<fieldset disabled={pending} className='space-y-5'>
				<div className='hidden' aria-hidden>
					<label htmlFor={`${id}-fax`}>Fax</label>
					<input
						id={`${id}-fax`}
						name='fax_number'
						tabIndex={-1}
						autoComplete='off'
					/>
				</div>
				{(compact || step === 2) && (
					<div className={compact ? 'grid gap-5 sm:grid-cols-2' : 'grid gap-5'}>
						{textField('name', copy.name, copy.namePlaceholder)}
						{textField('email', copy.email, copy.emailPlaceholder)}
					</div>
				)}
				{(compact || step === 1) && (
					<>
						{selectField(
							'industry',
							copy.industry,
							copy.industryPlaceholder,
							publicIcpCategories.map((category) => ({
								value: category.value,
								label: getPublicIcpCategoryLabel(category.value, locale)!,
							})),
						)}
						{selectField(
							'need',
							copy.need,
							copy.needPlaceholder,
							enquiryProjectTypes.map((value, index) => ({
								value,
								label: copy.options[index],
							})),
						)}
						{(!compact || isQuote) && (
							<div>
								{label('note', copy.note, true)}
								<Textarea
									id={`${id}-note`}
									value={values.note}
									onChange={(event) => update('note', event.target.value)}
									rows={3}
									maxLength={1000}
									aria-invalid={Boolean(fieldErrors.note)}
									aria-describedby={`${id}-note-hint${fieldErrors.note ? ` ${id}-note-error` : ''}`}
									className='rounded-none bg-background/70 px-3.5 py-3 text-base md:text-sm'
								/>
								<p
									id={`${id}-note-hint`}
									className='mt-2 text-xs leading-5 text-muted-foreground'
								>
									{copy.noteHint}
								</p>
								{fieldError('note')}
							</div>
						)}
					</>
				)}
				{!compact && step === 2 && textField('company', copy.company)}
				{error && (
					<p role='alert' className='text-sm leading-6 text-destructive'>
						{error}
					</p>
				)}
				<div className='flex gap-3 pt-1'>
					{!compact && step === 2 && (
						<Button
							type='button'
							variant='outline'
							className='min-h-12 rounded-none'
							onClick={() => {
								trackAnalyticsEvent('lead_form_step_back', {
									...context.current(),
									form: formType,
									step,
									step_name: 'contact',
								});
								setError('');
								setFieldErrors({});
								setStep(1);
							}}
						>
							{copy.back}
						</Button>
					)}
					<Button
						type='submit'
						className='min-h-12 flex-1 rounded-none px-4 text-sm font-semibold'
						aria-busy={pending}
					>
						{pending
							? copy.submitting
							: !compact && step === 1
								? copy.next
								: copy.submit}
						<ArrowRightIcon className='ms-auto size-4 rtl-flip' aria-hidden />
					</Button>
				</div>
			</fieldset>
			{compact && (
				<p className='mt-3 text-center text-xs leading-5 text-muted-foreground'>
					{copy.nextHint}
				</p>
			)}
			<div className='mt-6 flex items-start gap-2.5 border-t border-border/70 pt-4 text-[11px] leading-5 text-muted-foreground'>
				<ShieldCheckIcon className='mt-0.5 size-4 shrink-0' aria-hidden />
				<p>{copy.privacy}</p>
			</div>
			{error && <BookingButton className='mt-4 min-h-11 w-full rounded-none' />}
		</form>
	);
}
