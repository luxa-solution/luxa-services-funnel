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
				'flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6',
				className,
			)}
		>
			{primaryCTA ? (
				<Button
					size='lg'
					className='min-h-12 w-full px-6 text-sm font-semibold sm:w-auto'
					render={<Link href={primaryCTA.href} />}
				>
					{primaryCTA.label}
					<ArrowRightIcon data-icon='inline-end' className='rtl-flip' />
				</Button>
			) : null}
			{secondaryCTA ? (
				<Link
					href={secondaryCTA.href}
					className='inline-flex min-h-12 items-center gap-2 text-sm font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50'
				>
					{secondaryCTA.label}
					<ArrowRightIcon aria-hidden className='size-4 rtl-flip' />
				</Link>
			) : null}
		</div>
	);
}
