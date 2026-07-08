import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { CTA } from '@/types/marketing';

type CTAButtonGroupProps = {
	primaryCTA?: CTA;
	secondaryCTA?: CTA;
	className?: string;
};

export function CTAButtonGroup({
	primaryCTA,
	secondaryCTA,
	className,
}: CTAButtonGroupProps) {
	if (!primaryCTA && !secondaryCTA) return null;

	return (
		<div
			className={cn(
				'flex flex-col gap-3 sm:flex-row sm:items-center',
				className,
			)}>
			{primaryCTA ? (
				<Button
					size='lg'
					className='h-11 px-6 text-sm font-semibold shadow-[0_0_24px_-6px_rgba(56,189,248,0.5)]'
					render={<Link href={primaryCTA.href} />}>
					{primaryCTA.label}
					<ArrowRightIcon
						data-icon='inline-end'
						className='rtl-flip'
					/>
				</Button>
			) : null}
			{secondaryCTA ? (
				<Button
					size='lg'
					variant='outline'
					className='h-11 px-6 text-sm font-medium'
					render={<Link href={secondaryCTA.href} />}>
					{secondaryCTA.label}
				</Button>
			) : null}
		</div>
	);
}
