'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { HomeIcon, RotateCcwIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';

export default function ErrorPage({
	error,
	unstable_retry,
}: {
	error: Error & { digest?: string };
	unstable_retry: () => void;
}) {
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
				className='animate-orb-drift pointer-events-none absolute -top-24 right-[15%] size-72 rounded-full bg-accent-teal/10 blur-3xl'
			/>

			<div className='relative mx-auto w-full max-w-2xl px-6 py-24 text-center'>
				<p className='font-mono text-xs font-semibold tracking-[0.2em] text-accent-teal'>
					UNEXPECTED ERROR
				</p>
				<h1 className='mt-6 text-4xl font-semibold tracking-tight text-balance md:text-5xl'>
					Something interrupted the{' '}
					<em className='serif-accent text-primary'>workflow</em>.
				</h1>
				<p className='mx-auto mt-5 max-w-md text-base leading-7 text-muted-foreground'>
					An unexpected error occurred. Try again, or head back and we&apos;ll
					keep the rest of the system running.
				</p>
				{error.digest ? (
					<p className='mt-3 font-mono text-xs text-muted-foreground/70'>
						Reference: {error.digest}
					</p>
				) : null}
				<div className='mt-8 flex flex-wrap items-center justify-center gap-3'>
					<Button
						className='h-11 px-6 shadow-[0_0_24px_-8px_rgba(56,189,248,0.4)]'
						onClick={() => unstable_retry()}>
						<RotateCcwIcon
							aria-hidden
							className='mr-1.5 size-4'
						/>
						Try again
					</Button>
					<Button
						variant='outline'
						className='h-11 px-6'
						render={<Link href='/' />}>
						<HomeIcon
							aria-hidden
							className='mr-1.5 size-4'
						/>
						Return home
					</Button>
				</div>
			</div>
		</section>
	);
}
