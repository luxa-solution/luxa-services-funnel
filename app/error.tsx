'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { HomeIcon, RotateCcwIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { errorPageCopy } from '@/data/localized';
import { useLocale } from '@/lib/locale-context';

export default function ErrorPage({
	error,
	unstable_retry,
}: {
	error: Error & { digest?: string };
	unstable_retry: () => void;
}) {
	const { locale } = useLocale();
	const copy = errorPageCopy[locale];

	useEffect(() => {
		// TODO(observability): report to an error-tracking service in the backend phase.
		console.error(error);
	}, [error]);

	return (
		<section className='relative flex min-h-[70vh] items-center overflow-hidden bg-hero-glow'>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-0 bg-grid-lines mask-fade-radial'
			/>
			<div
				aria-hidden
				className='pointer-events-none absolute left-0 top-20 h-px w-full bg-linear-to-r from-transparent via-accent-teal/35 to-transparent'
			/>
			<div
				aria-hidden
				className='pointer-events-none absolute bottom-20 left-0 h-px w-full bg-linear-to-r from-transparent via-primary/25 to-transparent'
			/>

			<div className='relative mx-auto w-full max-w-2xl px-6 py-24 text-center'>
				<p className='font-mono text-xs font-semibold tracking-[0.2em] text-accent-teal'>
					{copy.eyebrow}
				</p>
				<h1 className='mt-6 text-4xl font-semibold tracking-tight text-balance md:text-5xl'>
					{copy.titleStart}{' '}
					<em className='serif-accent text-primary'>{copy.titleAccent}</em>
					{copy.titleEnd}
				</h1>
				<p className='mx-auto mt-5 max-w-md text-base leading-7 text-muted-foreground'>
					{copy.description}
				</p>
				{error.digest ? (
					<p className='mt-3 font-mono text-xs text-muted-foreground/70'>
						{copy.reference}: {error.digest}
					</p>
				) : null}
				<div className='mt-8 flex flex-wrap items-center justify-center gap-3'>
					<Button
						className='h-11 px-6 shadow-[0_0_24px_-8px_color-mix(in_oklch,var(--primary)_40%,transparent)]'
						onClick={() => unstable_retry()}>
						<RotateCcwIcon
							aria-hidden
							className='me-1.5 size-4'
						/>
						{copy.tryAgain}
					</Button>
					<Button
						variant='outline'
						className='h-11 px-6'
						render={<Link href='/' />}>
						<HomeIcon
							aria-hidden
							className='me-1.5 size-4'
						/>
						{copy.returnHome}
					</Button>
					<Button
						variant='ghost'
						className='h-11 px-5 text-muted-foreground hover:text-foreground'
						render={<Link href='/audit' />}>
						{copy.startAudit}
					</Button>
				</div>
			</div>
		</section>
	);
}
