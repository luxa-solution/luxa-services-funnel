'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRightIcon, CheckIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { buyerJourney } from '@/data/buyer-journey';
import { localizedSite } from '@/data/localized';
import type { Locale } from '@/lib/locale';

export function ProjectStartingPoint({ locale }: { locale: Locale }) {
	const copy = buyerJourney[locale];
	const [selectedId, setSelectedId] = useState('build');
	const selected = copy.startingPoints.find((item) => item.id === selectedId)!;
	return (
		<div className='mt-8 grid border border-border lg:grid-cols-[1fr_1.2fr]'>
			<div role='group' aria-label={copy.choicesLabel} className='divide-y divide-border'>
				{copy.startingPoints.map((item) => (
					<button key={item.id} type='button' aria-pressed={selectedId === item.id} aria-controls='project-guidance' onClick={() => setSelectedId(item.id)} className='group flex min-h-24 w-full items-start gap-4 p-6 text-start outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring aria-pressed:bg-primary/10 sm:p-8'>
						<span className='flex-1'><span className='vh-card-title block'>{item.title}</span><span className='mt-2 block text-sm leading-6 text-muted-foreground'>{item.description}</span></span>
						{selectedId === item.id ? <CheckIcon aria-hidden className='mt-1 size-5 shrink-0 text-brand-readable' /> : <ArrowRightIcon aria-hidden className='rtl-flip mt-1 size-5 shrink-0 text-muted-foreground' />}
					</button>
				))}
			</div>
			<div id='project-guidance' className='border-t border-border bg-card p-6 sm:p-8 lg:border-s lg:border-t-0'>
				<div aria-live='polite' aria-atomic='true'>
					<p className='vh-eyebrow'>{copy.questionsLabel}</p>
					<h3 className='vh-card-title mt-4'>{selected.title}</h3>
					<ol className='mt-6 space-y-4'>
						{selected.questions.map((question, index) => <li key={question} className='flex gap-4 text-sm leading-7'><span aria-hidden className='font-mono text-brand-readable'>0{index + 1}</span><span>{question}</span></li>)}
					</ol>
					<p className='mt-6 border-t border-border pt-6 text-sm leading-7 text-muted-foreground'>{selected.next}</p>
				</div>
				<div className='mt-8 flex flex-wrap items-center gap-x-6 gap-y-3'>
					<Button className='h-auto min-h-12 whitespace-normal px-5 py-3' render={<Link href='/book-call' />}>{localizedSite[locale].primaryCTA.label}</Button>
					<Link href='/audit' className='inline-flex min-h-11 items-center text-sm underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring'>{copy.enquiry}</Link>
				</div>
			</div>
		</div>
	);
}
