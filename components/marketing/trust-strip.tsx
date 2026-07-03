import { cn } from '@/lib/utils';

type TrustStripProps = {
	items: readonly string[];
	label?: string;
	className?: string;
};

export function TrustStrip({
	items,
	label = 'What Luxa handles',
	className,
}: TrustStripProps) {
	return (
		<div className={cn('border-y border-border/60 bg-card/40', className)}>
			<div className='mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-6 py-8 md:flex-row md:justify-between'>
				<p className='shrink-0 text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase'>
					{label}
				</p>
				<ul className='flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-secondary-foreground md:justify-end'>
					{items.map((item) => (
						<li
							key={item}
							className='flex items-center gap-2'>
							<span
								aria-hidden
								className='size-1 rounded-full bg-primary/70'
							/>
							{item}
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}
