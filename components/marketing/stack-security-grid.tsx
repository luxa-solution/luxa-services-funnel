import {
	CreditCardIcon,
	DatabaseIcon,
	FileCheck2Icon,
	GlobeIcon,
	KeyRoundIcon,
	LayersIcon,
	ShieldCheckIcon,
	VideoIcon,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { getLocalizedStackItems } from '@/data/localized-marketing';
import { getServerLocale } from '@/lib/locale-server';

const stackIcons: LucideIcon[] = [
	LayersIcon,
	DatabaseIcon,
	CreditCardIcon,
	GlobeIcon,
	ShieldCheckIcon,
	KeyRoundIcon,
	FileCheck2Icon,
	VideoIcon,
];

export async function StackSecurityGrid() {
	const locale = await getServerLocale();
	const stackItems = getLocalizedStackItems(locale);

	return (
		<div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
			{stackItems.map((item, index) => {
				const Icon = stackIcons[index % stackIcons.length];
				return (
					<article
						key={item.title}
						className='surface-elevated card-lift rounded-2xl p-5 hover:border-primary/35'>
						<div className='mb-3 inline-flex size-9 items-center justify-center rounded-lg border border-primary/20 bg-linear-to-br from-primary/15 to-accent-violet/10 text-primary'>
							<Icon
								className='size-4'
								aria-hidden
							/>
						</div>
						<h3 className='text-sm font-semibold tracking-tight'>
							{item.title}
						</h3>
						<p className='mt-1.5 text-xs leading-5 text-muted-foreground'>
							{item.description}
						</p>
					</article>
				);
			})}
		</div>
	);
}
