import type { LucideIcon } from 'lucide-react';

import { FeatureCard } from '@/components/marketing/feature-card';
import { cn } from '@/lib/utils';

type Feature = {
	title: string;
	description: string;
	icon?: LucideIcon;
};

type FeatureGridProps = {
	features: Feature[];
	columns?: 2 | 3;
	className?: string;
};

export function FeatureGrid({
	features,
	columns = 3,
	className,
}: FeatureGridProps) {
	return (
		<div
			className={cn(
				'grid gap-4 sm:grid-cols-2',
				columns === 3 && 'lg:grid-cols-3',
				className,
			)}>
			{features.map((feature) => (
				<FeatureCard
					key={feature.title}
					title={feature.title}
					description={feature.description}
					icon={feature.icon}
				/>
			))}
		</div>
	);
}
