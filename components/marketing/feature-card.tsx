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
				'group surface-elevated card-lift relative rounded-none p-6 hover:border-primary/35',
				className,
			)}
		>
			{Icon ? (
				<div className='mb-4 vh-icon-block'>
					<Icon className='size-5' aria-hidden />
				</div>
			) : null}
			<h3 className='vh-card-title'>{title}</h3>
			<p className='mt-2 text-sm leading-6 text-muted-foreground'>
				{description}
			</p>
		</article>
	);
}
