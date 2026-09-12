import { LayersIcon, LayoutDashboardIcon, NetworkIcon } from 'lucide-react';
import type { Locale } from '@/lib/locale';
import type { PricingRange } from '@/types/marketing';

export function PricingRangeCard({
	pricingRange,
	locale = 'en',
}: {
	pricingRange: PricingRange;
	locale?: Locale;
}) {
	const Icon =
		pricingRange.id === 'starter'
			? LayoutDashboardIcon
			: pricingRange.id === 'focused'
				? LayersIcon
				: NetworkIcon;
	return (
		<article className='flex h-full flex-col rounded-[0.875rem] border border-border bg-background/70 p-6'>
			<Icon
				aria-hidden
				className='mb-6 size-6 text-brand-readable'
				strokeWidth={1.5}
			/>
			<h3 className='text-base font-semibold tracking-tight'>
				{pricingRange.name}
			</h3>
			<p className='mt-3 text-2xl font-semibold tracking-tight'>
				<bdi>{pricingRange.range}</bdi>
				<span className='ms-2 text-xs font-normal text-muted-foreground'>
					USD
				</span>
			</p>
			<p className='mt-4 flex-1 text-sm leading-6 text-muted-foreground'>
				{pricingRange.description}
			</p>
			<div className='mt-6 border-t border-border pt-5'>
				<p className='text-xs font-medium text-muted-foreground'>
					{locale === 'ar' ? 'قد يشمل نطاق العمل' : 'Scope may include'}
				</p>
				<ul className='mt-3 space-y-2'>
					{pricingRange.includes.slice(0, 3).map((item) => (
						<li key={item} className='flex gap-3 text-sm leading-6'>
							<span
								aria-hidden
								className='mt-2.5 size-1 shrink-0 rounded-full bg-brand-readable'
							/>
							{item}
						</li>
					))}
				</ul>
			</div>
		</article>
	);
}
