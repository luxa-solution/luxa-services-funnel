import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';
import type { Locale } from '@/lib/locale';
import { visualDirection } from '@/data/visual-direction';
import { localizedSite } from '@/data/localized';
import { SectionWrapper } from './section-wrapper';
import { Button } from '@/components/ui/button';

export function AuditStory({ locale }: { locale: Locale }) {
	const copy = visualDirection[locale].audit,
		cta = localizedSite[locale].primaryCTA;
	return (
		<div className='audit-story'>
			<SectionWrapper
				reveal={false}
				analyticsSection='platform_audit'
				className='py-20 md:py-28'
			>
				<div data-reveal className='grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-24'>
					<div>
						<p className='vh-eyebrow mb-6'>
							{locale === 'ar' ? 'مراجعة المنصة' : 'The Platform Audit'}
						</p>
						<h2 className='editorial-title'>
							{copy.title}
							<span className='display-accent block'>{copy.accent}</span>
						</h2>
					</div>
					<p className='max-w-md text-base leading-8 text-muted-foreground md:text-lg'>
						{copy.description}
					</p>
				</div>
				<ol className='audit-path mt-16 grid gap-10 md:grid-cols-3 md:gap-12'>
					{copy.steps.map((step, i) => (
						<li key={step.title} data-reveal className='relative'>
							<span className='audit-step-number' aria-hidden>
								0{i + 1}
							</span>
							<h3 className='mt-6 text-xl font-medium'>{step.title}</h3>
							<p className='mt-4 max-w-sm text-base leading-7 text-muted-foreground'>
								{step.description}
							</p>
						</li>
					))}
				</ol>
				<div data-reveal className='mt-12 flex flex-wrap items-center gap-x-8 gap-y-4'>
					<Button
						className='marketing-button min-h-13 px-6'
						render={<Link href={cta.href} />}
					>
						{cta.label}
						<ArrowRightIcon className='rtl-flip ms-3' aria-hidden />
					</Button>
					<Link href='/audit' className='editorial-link'>
						{copy.detail}
						<ArrowRightIcon className='rtl-flip size-4' aria-hidden />
					</Link>
				</div>
			</SectionWrapper>
		</div>
	);
}
