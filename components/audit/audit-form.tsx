'use client';

import * as React from 'react';
import Link from 'next/link';
import {
	ArrowLeftIcon,
	ArrowRightIcon,
	CalendarClockIcon,
	CheckCircle2Icon,
	LoaderCircleIcon,
	MailIcon,
} from 'lucide-react';

import { submitLead } from '@/app/actions/submit-lead';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { auditFormCopy } from '@/data/localized';
import {
	getPublicIcpCategoryLabel,
	publicIcpCategories,
	type PublicIcpCategory,
} from '@/data/icp-categories';
import { mailtoHref, site } from '@/data/site';
import { useLocale } from '@/lib/locale-context';
import { useTheme } from '@/lib/theme-context';
import { getAnalyticsContext } from '@/lib/analytics/context';
import { trackAnalyticsEvent } from '@/lib/analytics/client';
import { readAttribution } from '@/lib/analytics/attribution';
import {
	budgetRangeValues,
	getStableOptionValue,
	getValidationFieldCategory,
	projectTypeValues,
	timelineValues,
} from '@/lib/analytics/form-properties';
import {
	clearHomepageAuditDraft,
	homepageProjectTypes,
	readHomepageAuditDraft,
} from '@/lib/leads/audit-draft';

/* -------------------------------------------------------------------------
 * Form state
 * ---------------------------------------------------------------------- */

type FormData = {
	name: string;
	email: string;
	company: string;
	website: string;
	projectType: string;
	icpCategory: PublicIcpCategory | '';
	systemStatus: string;
	problems: string;
	improveFirst: string;
	budget: string;
	timeline: string;
	decisionStage: string;
	context: string;
	nextStep: string;
};

const initialData: FormData = {
	name: '',
	email: '',
	company: '',
	website: '',
	projectType: '',
	icpCategory: '',
	systemStatus: '',
	problems: '',
	improveFirst: '',
	budget: '',
	timeline: '',
	decisionStage: '',
	context: '',
	nextStep: '',
};

/** Required fields per step, checked before advancing. */
const requiredByStep: Array<Array<keyof FormData>> = [
	['name', 'email', 'company'],
	['projectType', 'icpCategory', 'systemStatus'],
	['problems', 'improveFirst'],
	['budget', 'timeline', 'decisionStage'],
	['nextStep'],
];

const auditStepNames = ['contact', 'platform', 'problems', 'readiness', 'next_step'] as const;

/* -------------------------------------------------------------------------
 * Field building blocks
 * ---------------------------------------------------------------------- */

function RadioCards({
	name,
	legend,
	value,
	onChange,
	options,
	columns = 2,
}: {
	name: string;
	legend: string;
	value: string;
	onChange: (value: string) => void;
	options: string[];
	columns?: 1 | 2;
}) {
	return (
		<fieldset className='space-y-3'>
			<legend className='text-sm font-medium'>{legend}</legend>
			<RadioGroup
				name={name}
				value={value}
				onValueChange={(next) => onChange(String(next))}
				className={columns === 2 ? 'grid gap-2 sm:grid-cols-2' : 'grid gap-2'}>
				{options.map((option) => (
					<Label
						key={option}
						className='flex cursor-pointer items-center gap-3 rounded-xl border border-border/80 bg-background/60 px-4 py-3 text-sm font-normal transition-colors has-data-checked:border-primary/60 has-data-checked:bg-accent/60 hover:border-border'>
						<RadioGroupItem value={option} />
						{option}
					</Label>
				))}
			</RadioGroup>
		</fieldset>
	);
}

/* -------------------------------------------------------------------------
 * Multi-step audit form
 * ---------------------------------------------------------------------- */

export function AuditForm() {
	const { locale } = useLocale();
	const { resolvedTheme } = useTheme();
	const copy = auditFormCopy[locale];
	const steps = copy.steps;
	const [step, setStep] = React.useState(0);
	const [data, setData] = React.useState<FormData>(initialData);
	const [error, setError] = React.useState<string | null>(null);
	const [submitError, setSubmitError] = React.useState<string | null>(null);
	const [isSubmitting, setIsSubmitting] = React.useState(false);
	const [submitted, setSubmitted] = React.useState(false);
	const [draftRestored, setDraftRestored] = React.useState(false);
	const headingRef = React.useRef<HTMLParagraphElement>(null);
	const formRef = React.useRef<HTMLFormElement>(null);
	const startedRef = React.useRef(false);
	const completedRef = React.useRef(false);
	const currentStepRef = React.useRef(0);
	const localeRef = React.useRef(locale);
	const themeRef = React.useRef(resolvedTheme);
	const selectionRef = React.useRef<{
		industry_segment?: PublicIcpCategory;
		project_type?: (typeof projectTypeValues)[number];
		budget_range?: (typeof budgetRangeValues)[number];
		timeline?: (typeof timelineValues)[number];
	}>({});
	const idempotencyKeyRef = React.useRef<string | null>(null);
	const formAttemptKey = React.useId();
	const analytics = () => getAnalyticsContext(locale, resolvedTheme);

	React.useEffect(() => {
		localeRef.current = locale;
		themeRef.current = resolvedTheme;
		selectionRef.current = {
			industry_segment: data.icpCategory || undefined,
			project_type: getStableOptionValue(data.projectType, copy.projectTypes, projectTypeValues),
			budget_range: getStableOptionValue(data.budget, copy.budgetRanges, budgetRangeValues),
			timeline: getStableOptionValue(data.timeline, copy.timelines, timelineValues),
		};
	}, [copy, data, locale, resolvedTheme]);

	React.useEffect(() => {
		const draft = readHomepageAuditDraft();
		if (!draft) return;
		const projectTypeIndex = homepageProjectTypes.indexOf(draft.projectType);
		if (projectTypeIndex < 0) return;

		const frame = window.requestAnimationFrame(() => {
			setData((current) => ({
				...current,
				name: draft.name,
				email: draft.email,
				company: draft.company,
				projectType: copy.projectTypes[projectTypeIndex] ?? '',
				icpCategory: draft.icp_category ?? '',
			}));
			currentStepRef.current = 1;
			setStep(1);
			setDraftRestored(true);
		});
		return () => window.cancelAnimationFrame(frame);
	}, [copy.projectTypes]);
	const stepProperties = (index: number) => ({
		...analytics(),
		form: 'platform_audit' as const,
		step: index + 1,
		step_name: auditStepNames[index],
		...selectionRef.current,
	});
	function startForm() {
		if (startedRef.current) return;
		startedRef.current = true;
		trackAnalyticsEvent(
			'lead_form_started',
			{ ...analytics(), form: 'platform_audit' },
			{ dedupeKey: formAttemptKey },
		);
	}

	const trackAbandonment = React.useCallback(() => {
		if (startedRef.current && !completedRef.current) {
			const abandonedStep = currentStepRef.current;
			trackAnalyticsEvent(
				'lead_form_abandoned',
				{
					...getAnalyticsContext(localeRef.current, themeRef.current),
					form: 'platform_audit',
					step: abandonedStep + 1,
					step_name: auditStepNames[abandonedStep],
					...selectionRef.current,
				},
				{ dedupeKey: formAttemptKey },
			);
		}
	}, [formAttemptKey]);

	React.useEffect(() => {
		window.addEventListener('pagehide', trackAbandonment);
		return () => {
			window.removeEventListener('pagehide', trackAbandonment);
			trackAbandonment();
		};
	}, [trackAbandonment]);

	const set = <K extends keyof FormData>(key: K, value: FormData[K]) => {
		startForm();
		setData((prev) => ({ ...prev, [key]: value }));
		setError(null);
		setSubmitError(null);
	};

	function validateStep(index: number) {
		const missing = requiredByStep[index].filter((key) => !data[key].trim());
		if (missing.length === 0) {
			if (index === 0 && !/^\S+@\S+\.\S+$/.test(data.email)) {
				return { message: copy.errors.email, reason: 'email' as const };
			}
			return null;
		}
		return {
			message: index === 2 ? copy.errors.problem : copy.errors.required,
			reason: 'required' as const,
		};
	}

	function goNext() {
		startForm();
		const problem = validateStep(step);
		if (problem) {
			trackAnalyticsEvent('lead_form_validation_failed', {
				...stepProperties(step),
				field_category: getValidationFieldCategory(step),
				reason: problem.reason,
			});
			setError(problem.message);
			window.requestAnimationFrame(() => {
				formRef.current
					?.querySelector<HTMLElement>(':invalid, [aria-invalid="true"]')
					?.focus();
			});
			return;
		}
		setError(null);
		trackAnalyticsEvent(
			'lead_form_step_completed',
			stepProperties(step),
			{ dedupeKey: `${formAttemptKey}:${step}` },
		);
		currentStepRef.current = Math.min(step + 1, steps.length - 1);
		setStep((current) => Math.min(current + 1, steps.length - 1));
		headingRef.current?.focus();
	}

	function goBack() {
		trackAnalyticsEvent('lead_form_step_back', stepProperties(step));
		setError(null);
		currentStepRef.current = Math.max(step - 1, 0);
		setStep((current) => Math.max(current - 1, 0));
		headingRef.current?.focus();
	}

	async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (isSubmitting) return;
		startForm();
		const problem = validateStep(step);
		if (problem) {
			trackAnalyticsEvent('lead_form_validation_failed', {
				...stepProperties(step),
				field_category: getValidationFieldCategory(step),
				reason: problem.reason,
			});
			setError(problem.message);
			return;
		}

		const formData = new FormData(event.currentTarget);
		idempotencyKeyRef.current ??= crypto.randomUUID();
		setSubmitError(null);
		setIsSubmitting(true);
		try {
			const result = await submitLead({
				idempotencyKey: idempotencyKeyRef.current,
				formType: 'platform_audit',
				locale,
				pathname: window.location.pathname,
				attribution: readAttribution(),
				honeypot: String(formData.get('fax_number') ?? ''),
				fullName: data.name,
				email: data.email,
				company: data.company,
				website: data.website,
				projectType: data.projectType,
				icp_category: data.icpCategory as PublicIcpCategory,
				systemStatus: data.systemStatus,
				problems: data.problems,
				improveFirst: data.improveFirst,
				budget: data.budget,
				timeline: data.timeline,
				decisionStage: data.decisionStage,
				context: data.context,
				nextStep: data.nextStep,
			});

			if (!result.success) {
				setSubmitError(
					result.code === 'rate_limited'
						? copy.rateLimitError
						: copy.submitError,
				);
				return;
			}

			trackAnalyticsEvent(
				'lead_form_step_completed',
				stepProperties(step),
				{ dedupeKey: `${formAttemptKey}:${step}` },
			);
			trackAnalyticsEvent(
				'lead_form_submitted',
				{
					...analytics(),
					form: 'platform_audit',
					...selectionRef.current,
				},
				{ dedupeKey: formAttemptKey },
			);
			completedRef.current = true;
			clearHomepageAuditDraft();
			setSubmitted(true);
		} catch {
			setSubmitError(copy.submitError);
		} finally {
			setIsSubmitting(false);
		}
	}

	/* ----- Success state ----- */
	if (submitted) {
		return (
			<div
				role='status'
				className='surface-liquid-glass rounded-2xl border-primary/25 p-8 md:p-10'>
				<CheckCircle2Icon
					className='size-8 text-accent-teal'
					aria-hidden
				/>
				<h2 className='mt-4 text-2xl font-semibold tracking-tight'>
					{copy.success.title}
				</h2>
				<p className='mt-3 max-w-lg leading-7 text-muted-foreground'>
					{data.nextStep === copy.nextSteps[1]
						? copy.success.descriptionCall
						: copy.success.descriptionEmail}
				</p>
				<div className='mt-6 flex flex-wrap gap-3'>
					<Button
						className='h-10'
						render={
							<a
								href={site.contact.calendlyUrl}
								target='_blank'
								rel='noopener noreferrer'
							/>
						}>
						<CalendarClockIcon data-icon='inline-start' />
						{copy.success.schedule}
					</Button>
					<Button
						variant='outline'
						className='h-10'
						render={<a href={mailtoHref} />}>
						<MailIcon data-icon='inline-start' />
						{copy.success.email}
					</Button>
					<Button
						variant='ghost'
						className='h-10'
						render={<Link href='/book-call' />}>
						{copy.success.callCovers}
						<ArrowRightIcon
							data-icon='inline-end'
							className='rtl-flip'
						/>
					</Button>
				</div>
			</div>
		);
	}

	const isLastStep = step === steps.length - 1;

	return (
		<form
			ref={formRef}
			onSubmit={handleSubmit}
			noValidate
			className='surface-premium rounded-2xl p-4 sm:p-6 md:p-10'>
			<div className='hidden' aria-hidden>
				<label htmlFor='audit-fax-number'>Fax number</label>
				<input
					id='audit-fax-number'
					name='fax_number'
					type='text'
					tabIndex={-1}
					autoComplete='off'
				/>
			</div>
			{/* Progress */}
			<div className='mb-8'>
				{draftRestored ? (
					<p
						role='status'
						className='mb-4 flex items-center gap-2 text-xs font-medium text-accent-teal'>
						<CheckCircle2Icon className='size-4' aria-hidden />
						{copy.draftRestored}
					</p>
				) : null}
				<div className='flex items-baseline justify-between gap-4'>
					<p
						ref={headingRef}
						tabIndex={-1}
						className='text-sm font-semibold tracking-tight outline-none'>
						<span className='font-mono text-xs text-primary'>
							{copy.progress(step + 1, steps.length)}
						</span>
						<span className='mx-2 text-border/60'>|</span>
						{steps[step].label}
					</p>
					<p className='hidden text-xs text-muted-foreground sm:block'>
						{steps[step].hint}
					</p>
				</div>
				<div
					role='progressbar'
					aria-valuemin={1}
					aria-valuemax={steps.length}
					aria-valuenow={step + 1}
					aria-label={copy.progressAria}
					className='mt-3 h-1 overflow-hidden rounded-full bg-border/60'>
					<div
						className='h-full rounded-full bg-linear-to-r from-primary to-primary/55 transition-[width] duration-500 ease-out'
						style={{ width: `${((step + 1) / steps.length) * 100}%` }}
					/>
				</div>
			</div>

			{/* Steps */}
			<div
				key={step}
				className='animate-step-in space-y-7'>
				{step === 0 ? (
					<div className='grid gap-6 sm:grid-cols-2'>
						<div className='space-y-2'>
							<Label htmlFor='audit-name'>{copy.fields.fullName}</Label>
							<Input
								id='audit-name'
								name='name'
								autoComplete='name'
								value={data.name}
								onChange={(e) => set('name', e.target.value)}
								maxLength={120}
								required
							/>
						</div>
						<div className='space-y-2'>
							<Label htmlFor='audit-email'>{copy.fields.workEmail}</Label>
							<Input
								id='audit-email'
								name='email'
								type='email'
								autoComplete='email'
								value={data.email}
								onChange={(e) => set('email', e.target.value)}
								maxLength={254}
								required
							/>
						</div>
						<div className='space-y-2'>
							<Label htmlFor='audit-company'>{copy.fields.company}</Label>
							<Input
								id='audit-company'
								name='company'
								autoComplete='organization'
								value={data.company}
								onChange={(e) => set('company', e.target.value)}
								maxLength={160}
								required
							/>
						</div>
						<div className='space-y-2'>
							<Label htmlFor='audit-website'>
								{copy.fields.website}{' '}
								<span className='font-normal text-muted-foreground'>
									({copy.fields.optional})
								</span>
							</Label>
							<Input
								id='audit-website'
								name='website'
								type='url'
								inputMode='url'
								placeholder='https://'
								value={data.website}
								onChange={(e) => set('website', e.target.value)}
								maxLength={500}
							/>
						</div>
					</div>
				) : null}

				{step === 1 ? (
					<>
						<RadioCards
							name='projectType'
							legend={copy.fields.projectType}
							value={data.projectType}
							onChange={(v) => set('projectType', v)}
							options={copy.projectTypes}
						/>
						<div className='space-y-3'>
							<Label htmlFor='audit-icp-category'>
								{copy.fields.icpCategory}
							</Label>
							<select
								id='audit-icp-category'
								name='icp_category'
								value={data.icpCategory}
								onChange={(event) =>
									set('icpCategory', event.target.value as PublicIcpCategory | '')
								}
								required
								className='min-h-11 w-full rounded-xl border border-border/80 bg-background/60 px-4 py-3 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'>
								<option value='' disabled>
									{locale === 'ar' ? 'اختر قطاعا' : 'Select an industry'}
								</option>
								{publicIcpCategories.map((option) => (
									<option key={option.value} value={option.value}>
										{getPublicIcpCategoryLabel(option.value, locale)}
									</option>
								))}
							</select>
							<p className='text-xs leading-5 text-muted-foreground'>
								{locale === 'ar'
									? 'يساعدنا هذا في توجيه تدقيق المنصة إلى سياقك التشغيلي.'
									: 'This helps us tailor the Platform Audit to your operating context.'}
							</p>
						</div>
						<RadioCards
							name='systemStatus'
							legend={copy.fields.systemStatus}
							value={data.systemStatus}
							onChange={(v) => set('systemStatus', v)}
							options={copy.systemStatuses}
						/>
					</>
				) : null}

				{step === 2 ? (
					<>
						<div className='space-y-2'>
							<Label htmlFor='audit-problems'>
								{copy.fields.problems}
							</Label>
							<Textarea
								id='audit-problems'
								name='problems'
								rows={5}
								placeholder={copy.fields.problemsPlaceholder}
								value={data.problems}
								onChange={(e) => set('problems', e.target.value)}
								maxLength={5000}
								required
							/>
							<p className='text-xs leading-5 text-muted-foreground'>
								{copy.fields.problemsHelp}
							</p>
						</div>
						<RadioCards
							name='improveFirst'
							legend={copy.fields.improveFirst}
							value={data.improveFirst}
							onChange={(v) => set('improveFirst', v)}
							options={copy.improveFirstOptions}
						/>
					</>
				) : null}

				{step === 3 ? (
					<>
						<RadioCards
							name='budget'
							legend={copy.fields.budget}
							value={data.budget}
							onChange={(v) => set('budget', v)}
							options={copy.budgetRanges}
						/>
						<RadioCards
							name='timeline'
							legend={copy.fields.timeline}
							value={data.timeline}
							onChange={(v) => set('timeline', v)}
							options={copy.timelines}
						/>
						<RadioCards
							name='decisionStage'
							legend={copy.fields.decisionStage}
							value={data.decisionStage}
							onChange={(v) => set('decisionStage', v)}
							options={copy.decisionStages}
							columns={1}
						/>
						<p className='text-xs leading-5 text-muted-foreground'>
							{copy.fields.rangeHelp}
						</p>
					</>
				) : null}

				{step === 4 ? (
					<>
						<div className='space-y-2'>
							<Label htmlFor='audit-context'>
								{copy.fields.context}{' '}
								<span className='font-normal text-muted-foreground'>
									({copy.fields.optional})
								</span>
							</Label>
							<Textarea
								id='audit-context'
								name='context'
								rows={4}
								placeholder={copy.fields.contextPlaceholder}
								value={data.context}
								onChange={(e) => set('context', e.target.value)}
								maxLength={5000}
							/>
						</div>
						<RadioCards
							name='nextStep'
							legend={copy.fields.nextStep}
							value={data.nextStep}
							onChange={(v) => set('nextStep', v)}
							options={copy.nextSteps}
						/>
					</>
				) : null}
			</div>

			{/* Error */}
			<div
				aria-live='polite'
				className='min-h-6 pt-4'>
				{error || submitError ? (
					<p role='alert' className='form-error-reveal text-sm text-destructive'>
						{error ?? submitError}
					</p>
				) : null}
			</div>

			{/* Navigation */}
			<div className='mt-2 flex flex-col-reverse gap-3 border-t border-border/60 pt-6 sm:flex-row sm:items-center sm:justify-between'>
				{step > 0 ? (
					<Button
						type='button'
						variant='ghost'
						disabled={isSubmitting}
						className='min-h-11 text-muted-foreground hover:text-foreground'
						onClick={goBack}>
						<ArrowLeftIcon
							data-icon='inline-start'
							className='rtl-flip'
						/>
						{copy.back}
					</Button>
				) : (
					<p className='text-xs leading-5 text-muted-foreground'>
						{copy.noCommitment}
					</p>
				)}
				{isLastStep ? (
					<Button
						type='submit'
						disabled={isSubmitting}
						aria-busy={isSubmitting}
						className='h-11 px-8 shadow-[0_0_24px_-8px_var(--color-primary)]'>
						{isSubmitting ? (
							<LoaderCircleIcon className='animate-spin' aria-hidden />
						) : null}
						{isSubmitting ? copy.submitting : copy.submit}
						{!isSubmitting ? (
							<ArrowRightIcon
								data-icon='inline-end'
								className='rtl-flip'
							/>
						) : null}
					</Button>
				) : (
					<Button
						type='button'
						className='h-11 px-8'
						onClick={goNext}>
						{copy.continue}
						<ArrowRightIcon
							data-icon='inline-end'
							className='rtl-flip'
						/>
					</Button>
				)}
			</div>
		</form>
	);
}
