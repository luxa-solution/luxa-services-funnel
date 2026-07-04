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
				'group surface-elevated card-lift relative rounded-2xl p-6 hover:border-primary/35',
				className,
			)}>
			{Icon ? (
				<div className='mb-4 inline-flex size-10 items-center justify-center rounded-xl border border-primary/20 bg-linear-to-br from-primary/15 to-accent-violet/10 text-primary transition-colors group-hover:border-primary/35'>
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
