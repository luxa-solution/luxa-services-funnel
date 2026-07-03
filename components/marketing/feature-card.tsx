import type { LucideIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

type FeatureCardProps = {
	title: string;
	description: string;
	icon?: LucideIcon;
	className?: string;
};

export function FeatureCard({
	title,
	description,
	icon: Icon,
	className,
}: FeatureCardProps) {
	return (
		<article
			className={cn(
				'group relative rounded-2xl border border-border/80 bg-card p-6 transition-colors hover:border-primary/30',
				className,
			)}>
			{Icon ? (
				<div className='mb-4 inline-flex size-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary'>
					<Icon
						className='size-5'
						aria-hidden
					/>
				</div>
			) : null}
			<h3 className='text-base font-semibold tracking-tight'>{title}</h3>
			<p className='mt-2 text-sm leading-6 text-muted-foreground'>
				{description}
			</p>
		</article>
	);
}
