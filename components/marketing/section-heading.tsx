import { cn } from '@/lib/utils';

type EyebrowProps = {
	children: string;
	className?: string;
};

export function Eyebrow({ children, className }: EyebrowProps) {
	return (
		<p
			className={cn(
				'inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-brand-readable uppercase',
				className,
			)}
		>
			<span aria-hidden className='h-px w-6 bg-primary/60' />
			{children}
		</p>
	);
}

type SectionHeadingProps = {
	eyebrow?: string;
	title: string;
	description?: string;
	align?: 'left' | 'center';
	className?: string;
};

export function SectionHeading({
	eyebrow,
	title,
	description,
	align = 'left',
	className,
}: SectionHeadingProps) {
	return (
		<div
			className={cn(
				'max-w-2xl space-y-4',
				align === 'center' && 'mx-auto text-center',
				className,
			)}
		>
			{eyebrow ? (
				<Eyebrow className={cn(align === 'center' && 'justify-center')}>
					{eyebrow}
				</Eyebrow>
			) : null}
			<h2 className='text-3xl font-semibold tracking-tight text-balance md:text-4xl'>
				{title}
			</h2>
			{description ? (
				<p className='text-base leading-7 text-muted-foreground md:text-lg md:leading-8'>
					{description}
				</p>
			) : null}
		</div>
	);
}
