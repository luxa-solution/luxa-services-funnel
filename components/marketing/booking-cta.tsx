import Link from 'next/link';
import { ArrowRightIcon, CheckIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { funnelCopy } from '@/data/funnel';
import { localizedSite } from '@/data/localized';
import { enquiryCopy } from '@/data/audit';
import { visualDirection } from '@/data/visual-direction';
import { getServerLocale } from '@/lib/locale-server';
import { cn } from '@/lib/utils';
type BookingCTAProps = {
	title?: string;
	description?: string;
	showSecondary?: boolean;
	secondaryHref?: string;
	className?: string;
};
export async function BookingCTA({
	title,
	description,
	showSecondary = false,
	secondaryHref = '/audit',
	className,
}: BookingCTAProps) {
	const locale = await getServerLocale(),
		copy = funnelCopy[locale].booking,
		cta = localizedSite[locale].primaryCTA,
		display = visualDirection[locale].closing;
	return (
		<div
			data-marketing-component='booking-cta'
			className={cn('closing-audit', className)}
		>
			<p className='vh-eyebrow mb-6 text-brand-readable'>{copy.eyebrow}</p>
			<div className='grid gap-10 lg:grid-cols-[1.4fr_0.8fr] lg:items-end lg:gap-16'>
				<div>
					<h2 className='editorial-title'>
						{title ?? (
							<>
								{display.title}
								<span className='display-accent block'>{display.accent}</span>
							</>
						)}
					</h2>
					<p className='vh-supporting mt-6 max-w-xl'>
						{description ?? copy.description}
					</p>
				</div>
				<div>
					<Button
						className='marketing-button min-h-13 w-full px-6 text-sm'
						render={<Link href={cta.href} />}
					>
						{cta.label}
						<ArrowRightIcon className='rtl-flip ms-auto' aria-hidden />
					</Button>
					<ul className='mt-6 space-y-3'>
						{copy.points.map((point) => (
							<li
								key={point}
								className='flex items-center gap-3 text-sm leading-6 text-muted-foreground'
							>
								<CheckIcon
									className='size-4 shrink-0 text-brand-readable'
									aria-hidden
								/>
								{point}
							</li>
						))}
					</ul>
					{showSecondary && (
						<Link href={secondaryHref} className='editorial-link mt-4 text-sm'>
							{enquiryCopy[locale].enquiryLink}
							<ArrowRightIcon className='rtl-flip size-4' aria-hidden />
						</Link>
					)}
				</div>
			</div>
		</div>
	);
}
