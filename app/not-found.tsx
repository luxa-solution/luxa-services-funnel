import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRightIcon, HomeIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
	title: 'Page Not Found',
	description:
		'This page is not available, but the path back to Luxa is simple.',
};

export default function NotFound() {
	return (
		<section className='relative flex min-h-[70vh] items-center overflow-hidden bg-hero-glow'>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-0 bg-grid-lines mask-fade-radial'
			/>
			<div
				aria-hidden
				className='pointer-events-none absolute left-0 top-20 h-px w-full bg-linear-to-r from-transparent via-primary/35 to-transparent'
			/>
			<div
				aria-hidden
				className='pointer-events-none absolute bottom-20 left-0 h-px w-full bg-linear-to-r from-transparent via-accent-teal/25 to-transparent'
			/>

			<div className='relative mx-auto w-full max-w-2xl px-6 py-24 text-center'>
				<p className='font-mono text-xs font-semibold tracking-[0.2em] text-primary'>
					404 : ROUTE NOT FOUND
				</p>
				<h1 className='mt-6 text-4xl font-semibold tracking-tight text-balance md:text-5xl'>
					Even the best systems need a clear{' '}
					<em className='serif-accent text-primary'>route</em>.
				</h1>
				<p className='mx-auto mt-5 max-w-md text-base leading-7 text-muted-foreground'>
					This page is not available, but the path back to Luxa is simple.
					Return home, start the audit, or explore selected work.
				</p>
				<div className='mt-8 flex flex-wrap items-center justify-center gap-3'>
					<Button
						className='h-11 px-6 shadow-[0_0_24px_-8px_rgba(56,189,248,0.4)] bg-primary text-primary-foreground hover:bg-primary/95'
						render={<Link href='/' />}>
						<HomeIcon
							aria-hidden
							className='mr-1.5 size-4'
						/>
						Return Home
					</Button>
					<Button
						variant='outline'
						className='h-11 px-6'
						render={<Link href='/audit' />}>
						Start Audit
						<ArrowRightIcon
							aria-hidden
							className='ml-1.5 size-4'
						/>
					</Button>
					<Button
						variant='ghost'
						className='h-11 px-5 text-muted-foreground hover:text-foreground'
						render={<Link href='/case-studies' />}>
						View Selected Work
					</Button>
				</div>
			</div>
		</section>
	);
}
