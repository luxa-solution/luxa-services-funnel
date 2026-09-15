import Link from 'next/link';
import {
	ArrowRightIcon,
	Building2Icon,
	GraduationCapIcon,
	HeartPulseIcon,
	RocketIcon,
	type LucideIcon,
} from 'lucide-react';

import type { Locale } from '@/lib/locale';
import { cn } from '@/lib/utils';
import type { Industry } from '@/types/marketing';

const industryIcons: Record<string, LucideIcon> = {
	education: GraduationCapIcon,
	'healthcare-training': HeartPulseIcon,
	'business-operations': Building2Icon,
	'saas-founders': RocketIcon,
};

type IndustryPathwaysProps = {
	industries: Industry[];
	locale?: Locale;
};

export function IndustryPathways({
	industries,
	locale = 'en',
}: IndustryPathwaysProps) {
	const isAr = locale === 'ar';

	return (
		<div className='divide-y divide-border/60 border-y border-border/60'>
			{industries.map((industry, index) => {
				const Icon = industryIcons[industry.slug] ?? Building2Icon;
				return (
					<Link
						key={industry.slug}
						href={industry.href}
						className='group grid gap-5 py-6 outline-none transition-colors hover:bg-card/20 focus-visible:ring-3 focus-visible:ring-ring/50 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:px-4'>
						<div className='flex items-start gap-4'>
							<span className='mt-1 flex size-10 shrink-0 items-center justify-center rounded-none border border-border/70 bg-background/45 text-primary transition-all duration-200 group-hover:border-primary/35 group-hover:bg-primary/10 group-hover:scale-[1.03]'>
								<Icon
									className='size-4.5'
									aria-hidden
								/>
							</span>
							<div>
								<p className='font-mono text-[0.7rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase'>
									{String(index + 1).padStart(2, '0')}
								</p>
								<h3 className='mt-1 text-xl font-semibold tracking-tight text-foreground md:text-2xl'>
									{industry.title}
								</h3>
							</div>
						</div>

						<div className='grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-start'>
							<div>
								<p className='max-w-2xl text-sm leading-6 text-muted-foreground md:text-base md:leading-7'>
									{industry.summary}
								</p>
								<ul className='mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-secondary-foreground'>
									{industry.commonNeeds.map((need) => (
										<li
											key={need}
											className='flex items-center gap-2'>
											<span
												aria-hidden
												className='size-1 rounded-none bg-primary/70'
											/>
											{need}
										</li>
									))}
								</ul>
							</div>
							<span
								className={cn(
									'mt-1 inline-flex size-9 items-center justify-center rounded-none border border-border/70 text-primary transition-all duration-200',
									'group-hover:border-primary/45 group-hover:bg-primary/10',
									isAr ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1',
								)}
								aria-hidden>
								<ArrowRightIcon className='size-4 rtl-flip' />
							</span>
						</div>
					</Link>
				);
			})}
		</div>
	);
}
