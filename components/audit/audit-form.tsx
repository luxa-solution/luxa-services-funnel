'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRightIcon, CheckCircle2Icon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';

const projectTypes = [
	'LMS / education platform',
	'Healthcare training platform',
	'Business dashboard',
	'Internal operations tool',
	'SaaS portal',
	'Existing system rebuild',
	'Not sure yet',
];

const budgetRanges = [
	'Under $3k',
	'$3k–$8k',
	'$8k–$20k',
	'$20k+',
	'Not sure yet',
];

const timelines = [
	'Immediately',
	'Within 30 days',
	'1–3 months',
	'3+ months',
	'Researching only',
];

function RadioFieldset({
	legend,
	name,
	options,
}: {
	legend: string;
	name: string;
	options: string[];
}) {
	return (
		<fieldset className='space-y-3'>
			<legend className='text-sm font-medium'>{legend}</legend>
			<RadioGroup
				name={name}
				className='grid gap-2 sm:grid-cols-2'>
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

export function AuditForm() {
	const [submitted, setSubmitted] = React.useState(false);

	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setSubmitted(true);
	}

	if (submitted) {
		return (
			<div
				role='status'
				className='rounded-2xl border border-primary/25 bg-card p-8 md:p-10'>
				<CheckCircle2Icon
					className='size-8 text-chart-2'
					aria-hidden
				/>
				<h2 className='mt-4 text-2xl font-semibold tracking-tight'>
					Your audit request is in.
				</h2>
				<p className='mt-3 max-w-lg leading-7 text-muted-foreground'>
					We&apos;ll review your workflow and platform context, then follow up
					with next steps for your Platform Audit — including how to book the
					audit call.
				</p>
				<div className='mt-6 flex flex-wrap gap-3'>
					<Button
						className='h-10'
						render={<Link href='/book-call' />}>
						Book the audit call
						<ArrowRightIcon aria-hidden />
					</Button>
					<Button
						variant='outline'
						className='h-10'
						render={<Link href='/case-studies' />}>
						View case studies
					</Button>
				</div>
			</div>
		);
	}

	return (
		<form
			onSubmit={handleSubmit}
			className='space-y-8 rounded-2xl border border-border/80 bg-card p-6 md:p-10'>
			<div className='grid gap-6 sm:grid-cols-2'>
				<div className='space-y-2'>
					<Label htmlFor='audit-name'>Full name</Label>
					<Input
						id='audit-name'
						name='name'
						autoComplete='name'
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
						required
					/>
				</div>
				<div className='space-y-2'>
					<Label htmlFor='audit-company'>Company</Label>
					<Input
						id='audit-company'
						name='company'
						autoComplete='organization'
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
					/>
				</div>
				<div className='space-y-2 sm:col-span-2'>
					<Label htmlFor='audit-role'>Your role</Label>
					<Input
						id='audit-role'
						name='role'
						placeholder='Founder, operations lead, program director…'
						required
					/>
				</div>
			</div>

			<RadioFieldset
				legend='What kind of system do you need?'
				name='projectType'
				options={projectTypes}
			/>

			<div className='space-y-2'>
				<Label htmlFor='audit-problems'>
					What&apos;s breaking down in your current setup?
				</Label>
				<Textarea
					id='audit-problems'
					name='problems'
					rows={4}
					placeholder="Manual reporting, scattered spreadsheets, a template LMS you've outgrown…"
					required
				/>
			</div>

			<RadioFieldset
				legend='Budget range'
				name='budget'
				options={budgetRanges}
			/>

			<RadioFieldset
				legend='Timeline'
				name='timeline'
				options={timelines}
			/>

			<div className='space-y-2'>
				<Label htmlFor='audit-context'>
					Anything else we should know?{' '}
					<span className='font-normal text-muted-foreground'>(optional)</span>
				</Label>
				<Textarea
					id='audit-context'
					name='context'
					rows={3}
					placeholder='Existing tools, team size, deadlines, compliance requirements…'
				/>
			</div>

			<div className='space-y-3'>
				<Button
					type='submit'
					className='h-11 w-full shadow-[0_0_24px_-8px_var(--color-primary)] sm:w-auto sm:px-8'>
					Request my Platform Audit
					<ArrowRightIcon aria-hidden />
				</Button>
				<p className='text-xs leading-5 text-muted-foreground'>
					No commitment. We review every request and reply with honest guidance
					— even if the answer is &ldquo;you don&apos;t need a custom build
					yet.&rdquo;
				</p>
			</div>
		</form>
	);
}
