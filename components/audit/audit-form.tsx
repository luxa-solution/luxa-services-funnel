'use client';

import * as React from 'react';
import Link from 'next/link';
import {
	ArrowLeftIcon,
	ArrowRightIcon,
	CalendarClockIcon,
	CheckCircle2Icon,
	MailIcon,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { mailtoHref, site } from '@/data/site';

/* -------------------------------------------------------------------------
 * Options
 * ---------------------------------------------------------------------- */

const projectTypes = [
	'LMS / education platform',
	'Business dashboard',
	'Internal operations tool',
	'SaaS portal',
	'Rebuild of an existing system',
	'Not sure yet',
];

const segments = [
	'Education',
	'Healthcare training',
	'Business operations',
	'SaaS',
	'Other',
];

const systemStatuses = [
	'Spreadsheets and manual tools',
	"Off-the-shelf software we've outgrown",
	'A custom system that needs rework',
	'Starting from nothing',
];

const improveFirstOptions = [
	'Reporting and visibility',
	'Manual admin work',
	'Customer or learner experience',
	'Payments and billing',
	'All of it — needs mapping',
];

const budgetRanges = [
	'Exploring — audit first',
	'$8k–$15k',
	'$15k–$35k',
	'$35k+',
];

const timelines = [
	'As soon as possible',
	'This quarter',
	'Next quarter',
	'Researching for later',
];

const decisionStages = [
	'I can approve this',
	"I'm preparing the case for a decision maker",
	'Still exploring options',
];

const nextSteps = ['Email me first', 'Schedule a call', 'Send me next steps'];

/* -------------------------------------------------------------------------
 * Form state
 * ---------------------------------------------------------------------- */

type FormData = {
	name: string;
	email: string;
	company: string;
	website: string;
	projectType: string;
	segment: string;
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
	segment: '',
	systemStatus: '',
	problems: '',
	improveFirst: '',
	budget: '',
	timeline: '',
	decisionStage: '',
	context: '',
	nextStep: '',
};

const steps = [
	{ label: 'Your business', hint: 'Who we should reply to.' },
	{ label: 'What you need', hint: 'The kind of system on your mind.' },
	{ label: "What's broken", hint: 'In your own words — no jargon needed.' },
	{ label: 'Scope & timing', hint: 'Guidance, not commitment.' },
	{ label: 'Final context', hint: 'How you want to move next.' },
] as const;

/** Required fields per step — checked before advancing. */
const requiredByStep: Array<Array<keyof FormData>> = [
	['name', 'email', 'company'],
	['projectType', 'segment', 'systemStatus'],
	['problems', 'improveFirst'],
	['budget', 'timeline', 'decisionStage'],
	['nextStep'],
];

/* -------------------------------------------------------------------------
 * Field building blocks
 * ---------------------------------------------------------------------- */

function RadioCards({
	legend,
	value,
	onChange,
	options,
	columns = 2,
}: {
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
	const [step, setStep] = React.useState(0);
	const [data, setData] = React.useState<FormData>(initialData);
	const [error, setError] = React.useState<string | null>(null);
	const [submitted, setSubmitted] = React.useState(false);
	const headingRef = React.useRef<HTMLParagraphElement>(null);

	const set = <K extends keyof FormData>(key: K, value: FormData[K]) => {
		setData((prev) => ({ ...prev, [key]: value }));
		setError(null);
	};

	function validateStep(index: number): string | null {
		const missing = requiredByStep[index].filter((key) => !data[key].trim());
		if (missing.length === 0) {
			if (index === 0 && !/^\S+@\S+\.\S+$/.test(data.email)) {
				return "That email doesn't look complete — mind checking it?";
			}
			return null;
		}
		return index === 2
			? 'A sentence or two about the problem helps us prepare properly.'
			: 'A couple of fields still need an answer before we continue.';
	}

	function goNext() {
		const problem = validateStep(step);
		if (problem) {
			setError(problem);
			return;
		}
		setError(null);
		setStep((current) => Math.min(current + 1, steps.length - 1));
		headingRef.current?.focus();
	}

	function goBack() {
		setError(null);
		setStep((current) => Math.max(current - 1, 0));
		headingRef.current?.focus();
	}

	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const problem = validateStep(step);
		if (problem) {
			setError(problem);
			return;
		}
		// TODO(backend): persist the audit submission (Supabase) and send the
		// confirmation email (Resend) once the backend phase begins. Until then
		// this is a polished frontend flow only.
		setSubmitted(true);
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
					Your audit request is in.
				</h2>
				<p className='mt-3 max-w-lg leading-7 text-muted-foreground'>
					We&apos;ll review your context and reply
					{data.nextStep === 'Schedule a call'
						? ' with call times'
						: ' by email'}{' '}
					— usually within one working day. If you&apos;d rather not wait, pick
					a time now.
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
						Schedule the call
					</Button>
					<Button
						variant='outline'
						className='h-10'
						render={<a href={mailtoHref} />}>
						<MailIcon data-icon='inline-start' />
						Email Luxa
					</Button>
					<Button
						variant='ghost'
						className='h-10'
						render={<Link href='/book-call' />}>
						What the call covers
						<ArrowRightIcon data-icon='inline-end' />
					</Button>
				</div>
			</div>
		);
	}

	const isLastStep = step === steps.length - 1;

	return (
		<form
			onSubmit={handleSubmit}
			noValidate
			className='surface-premium rounded-2xl p-6 md:p-10'>
			{/* Progress */}
			<div className='mb-8'>
				<div className='flex items-baseline justify-between gap-4'>
					<p
						ref={headingRef}
						tabIndex={-1}
						className='text-sm font-semibold tracking-tight outline-none'>
						<span className='font-mono text-xs text-primary'>
							Step {step + 1} of {steps.length}
						</span>
						<span className='mx-2 text-border'>—</span>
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
					aria-label='Audit form progress'
					className='mt-3 h-1 overflow-hidden rounded-full bg-border/60'>
					<div
						className='h-full rounded-full bg-linear-to-r from-primary to-accent-violet transition-[width] duration-500 ease-out'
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
							<Label htmlFor='audit-name'>Full name</Label>
							<Input
								id='audit-name'
								name='name'
								autoComplete='name'
								value={data.name}
								onChange={(e) => set('name', e.target.value)}
								required
							/>
						</div>
						<div className='space-y-2'>
							<Label htmlFor='audit-email'>Work email</Label>
							<Input
								id='audit-email'
								name='email'
								type='email'
								autoComplete='email'
								value={data.email}
								onChange={(e) => set('email', e.target.value)}
								required
							/>
						</div>
						<div className='space-y-2'>
							<Label htmlFor='audit-company'>Company</Label>
							<Input
								id='audit-company'
								name='company'
								autoComplete='organization'
								value={data.company}
								onChange={(e) => set('company', e.target.value)}
								required
							/>
						</div>
						<div className='space-y-2'>
							<Label htmlFor='audit-website'>
								Website{' '}
								<span className='font-normal text-muted-foreground'>
									(optional)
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
							/>
						</div>
					</div>
				) : null}

				{step === 1 ? (
					<>
						<RadioCards
							legend='What kind of system do you need?'
							value={data.projectType}
							onChange={(v) => set('projectType', v)}
							options={projectTypes}
						/>
						<RadioCards
							legend='Which world are you operating in?'
							value={data.segment}
							onChange={(v) => set('segment', v)}
							options={segments}
						/>
						<RadioCards
							legend='What runs the operation today?'
							value={data.systemStatus}
							onChange={(v) => set('systemStatus', v)}
							options={systemStatuses}
						/>
					</>
				) : null}

				{step === 2 ? (
					<>
						<div className='space-y-2'>
							<Label htmlFor='audit-problems'>
								What&apos;s breaking down right now?
							</Label>
							<Textarea
								id='audit-problems'
								name='problems'
								rows={5}
								placeholder="Manual reporting, scattered spreadsheets, a template LMS you've outgrown…"
								value={data.problems}
								onChange={(e) => set('problems', e.target.value)}
								required
							/>
							<p className='text-xs leading-5 text-muted-foreground'>
								Plain language is perfect — this is what we read before the
								call.
							</p>
						</div>
						<RadioCards
							legend='What must improve first?'
							value={data.improveFirst}
							onChange={(v) => set('improveFirst', v)}
							options={improveFirstOptions}
						/>
					</>
				) : null}

				{step === 3 ? (
					<>
						<RadioCards
							legend='Budget range'
							value={data.budget}
							onChange={(v) => set('budget', v)}
							options={budgetRanges}
						/>
						<RadioCards
							legend='Timeline'
							value={data.timeline}
							onChange={(v) => set('timeline', v)}
							options={timelines}
						/>
						<RadioCards
							legend='Where are you in the decision?'
							value={data.decisionStage}
							onChange={(v) => set('decisionStage', v)}
							options={decisionStages}
							columns={1}
						/>
						<p className='text-xs leading-5 text-muted-foreground'>
							Ranges are guidance only — the audit turns them into a real
							number.
						</p>
					</>
				) : null}

				{step === 4 ? (
					<>
						<div className='space-y-2'>
							<Label htmlFor='audit-context'>
								Anything else we should know?{' '}
								<span className='font-normal text-muted-foreground'>
									(optional)
								</span>
							</Label>
							<Textarea
								id='audit-context'
								name='context'
								rows={4}
								placeholder='Existing tools, team size, deadlines, compliance requirements…'
								value={data.context}
								onChange={(e) => set('context', e.target.value)}
							/>
						</div>
						<RadioCards
							legend='Preferred next step'
							value={data.nextStep}
							onChange={(v) => set('nextStep', v)}
							options={nextSteps}
						/>
					</>
				) : null}
			</div>

			{/* Error */}
			<div
				aria-live='polite'
				className='min-h-6 pt-4'>
				{error ? <p className='text-sm text-destructive'>{error}</p> : null}
			</div>

			{/* Navigation */}
			<div className='mt-2 flex flex-col-reverse gap-3 border-t border-border/60 pt-6 sm:flex-row sm:items-center sm:justify-between'>
				{step > 0 ? (
					<Button
						type='button'
						variant='ghost'
						className='h-10 text-muted-foreground hover:text-foreground'
						onClick={goBack}>
						<ArrowLeftIcon data-icon='inline-start' />
						Back
					</Button>
				) : (
					<p className='text-xs leading-5 text-muted-foreground'>
						No commitment — we reply with honest guidance either way.
					</p>
				)}
				{isLastStep ? (
					<Button
						type='submit'
						className='h-11 px-8 shadow-[0_0_24px_-8px_var(--color-primary)]'>
						Request my Platform Audit
						<ArrowRightIcon data-icon='inline-end' />
					</Button>
				) : (
					<Button
						type='button'
						className='h-11 px-8'
						onClick={goNext}>
						Continue
						<ArrowRightIcon data-icon='inline-end' />
					</Button>
				)}
			</div>
		</form>
	);
}
