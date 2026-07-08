import { CheckIcon, SparklesIcon } from 'lucide-react';

import { CountUpNumber } from '@/components/marketing/count-up-number';
import { pricingCardCopy } from '@/data/localized';
import type { Locale } from '@/lib/locale';
import { cn } from '@/lib/utils';
import type { PricingRange } from '@/types/marketing';

type PricingRangeCardProps = {
	pricingRange: PricingRange;
	highlighted?: boolean;
	locale?: Locale;
};

export function PricingRangeCard({
	pricingRange,
	highlighted = false,
	locale = 'en',
}: PricingRangeCardProps) {
	const isAr = locale === 'ar';
	const copy = pricingCardCopy[locale];
	let figure:
		| { kind: 'text'; label: string }
		| { kind: 'money'; value: number; suffix: string };
	let rangeNote = copy.defaultNote;
	let bestFor =
		pricingRange.bestFor[0] ??
		copy.defaultBestFor;

	if (pricingRange.range === 'Exploratory' || pricingRange.range === 'استكشافي') {
		figure = { kind: 'text', label: copy.auditFirst };
		rangeNote = copy.blueprintBeforeBuild;
		bestFor = isAr
			? 'للفرق التي تحتاج رسم النظام الصحيح قبل الإنفاق على البناء.'
			: 'For teams that need the right system mapped before spending on build.';
	} else if (pricingRange.range === '$8k-$15k') {
		figure = { kind: 'money', value: 8, suffix: 'k' };
		rangeNote = isAr ? 'مشاريع شائعة: $8k إلى $15k' : 'Typical builds: $8k to $15k';
		bestFor = isAr
			? 'للفرق التي تستبدل الجداول بعرض تشغيلي مضبوط واحد.'
			: 'For teams replacing spreadsheets with one controlled operating view.';
	} else if (pricingRange.range === '$15k-$35k') {
		figure = { kind: 'money', value: 15, suffix: 'k' };
		rangeNote = isAr ? 'مشاريع شائعة: $15k إلى $35k' : 'Typical builds: $15k to $35k';
		bestFor = isAr
			? 'للأعمال التي تجمع المستخدمين وسير العمل والمدفوعات والتقارير.'
			: 'For businesses bringing users, workflows, payments, and reporting together.';
	} else if (pricingRange.range === '$35k+') {
		figure = { kind: 'money', value: 35, suffix: 'k+' };
		rangeNote = isAr ? 'مشاريع شائعة: $35k+' : 'Typical builds: $35k+';
		bestFor = isAr
			? 'للمنصات المعقدة متعددة الأدوار أو التكاملات أو المراحل.'
			: 'For complex platforms with multiple roles, integrations, or phases.';
	} else {
		figure = { kind: 'text', label: pricingRange.range };
	}

	return (
		<article
			className={cn(
				'card-lift relative flex min-h-full flex-col overflow-hidden rounded-2xl p-6 transition-all md:p-8',
				highlighted
					? 'surface-liquid-glass border-primary/45 shadow-[0_0_48px_-16px_rgba(56,189,248,0.35)] hover:border-primary/60'
					: 'surface-premium border-border/80 hover:border-accent-warm/35',
			)}>
			<div
				aria-hidden
				className={cn(
					'absolute inset-x-0 top-0 h-1 bg-linear-to-r',
					highlighted
						? 'from-primary via-accent-violet to-accent-teal'
						: 'from-accent-warm/80 via-primary/40 to-transparent',
				)}
			/>
			<div className='flex items-center justify-between gap-3'>
				<p className='text-xs font-semibold tracking-[0.16em] text-muted-foreground/90 uppercase'>
					{pricingRange.name}
				</p>
				{highlighted ? (
					<span className='inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-primary uppercase'>
						<SparklesIcon className='size-2.5' />
						{copy.recommended}
					</span>
				) : null}
			</div>

			<div className='mt-6 flex flex-col gap-2'>
				<span className='flex min-h-14 items-baseline gap-2 text-foreground'>
					{figure.kind === 'money' ? (
						<>
							<span className='serif-accent text-xl text-muted-foreground md:text-2xl'>
								{copy.from}
							</span>
							<span className='pricing-figure font-serif text-6xl leading-none font-normal italic tabular-nums text-foreground md:text-7xl'>
								<CountUpNumber
									value={figure.value}
									prefix='$'
									suffix={figure.suffix}
									aria-label={`${copy.from} $${figure.value}${figure.suffix}`}
								/>
							</span>
						</>
					) : (
						<span className='pricing-figure font-serif text-5xl leading-none font-normal italic text-foreground md:text-6xl'>
							{figure.label}
						</span>
					)}
				</span>
				<span className='text-xs font-semibold tracking-[0.14em] text-accent-warm uppercase'>
					{rangeNote}
				</span>
			</div>

			<div className='mt-5 rounded-xl border border-border/60 bg-background/35 p-4'>
				<p className='text-[10px] font-bold tracking-widest text-muted-foreground uppercase'>
					{copy.bestFor}
				</p>
				<p className='mt-2 text-sm font-medium leading-6 text-secondary-foreground'>
					{bestFor}
				</p>
			</div>

			<div className='mt-5 flex-1 space-y-3.5'>
				<p className='text-[10px] font-bold tracking-widest text-muted-foreground uppercase'>
					{copy.essentials}
				</p>
				<ul className='space-y-2.5 text-sm text-muted-foreground'>
					{pricingRange.includes.slice(0, 4).map((item) => (
						<li
							key={item}
							className='flex items-start gap-2.5'>
							<CheckIcon
								className='mt-0.5 size-4 shrink-0 text-accent-teal'
								aria-hidden
							/>
							<span className='text-sm leading-tight font-medium'>{item}</span>
						</li>
					))}
				</ul>
			</div>

			<div className='mt-8 border-t border-border/40 pt-4'>
				<p className='text-[11px] leading-relaxed text-muted-foreground/80'>
					<span className='serif-accent text-sm text-secondary-foreground'>
						{copy.scopeFollowsReality}
					</span>{' '}
					{copy.scopeDescription}
				</p>
			</div>
		</article>
	);
}
