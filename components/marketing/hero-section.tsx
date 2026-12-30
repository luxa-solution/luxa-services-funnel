import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';
import { Container } from './container';
import { TiltFigure } from '@/components/motion/tilt-figure';
import { ProductFrame } from './product-frame';
import { Button } from '@/components/ui/button';
import { visualDirection } from '@/data/visual-direction';
import { localizedSite } from '@/data/localized';
import type { Locale } from '@/lib/locale';

export function HeroSection({ locale }: { locale: Locale }) {
	const copy = visualDirection[locale].hero,
		labels = localizedSite[locale];
	return (
		<header
			data-analytics-section='hero'
			className='product-hero relative isolate overflow-hidden'
		>
			<Container className='hero-layout relative pb-12 pt-12 md:pb-16 md:pt-20 lg:pb-24 lg:pt-24'>
				<div className='hero-copy relative z-10'>
					<p className='vh-eyebrow animate-rise mb-6 text-brand-readable'>
						{locale === 'ar'
							? 'برمجيات حول طريقة عملك'
							: 'Software, shaped around your work'}
					</p>
					<h1 className='hero-title animate-rise animate-rise-delay-1'>
						{copy.title}{' '}
						<span className='display-accent block'>{copy.accent}</span>
					</h1>
					<p className='vh-supporting animate-rise animate-rise-delay-2 mt-6 max-w-lg'>{copy.description}</p>
					<div className='animate-rise animate-rise-delay-3 mt-8 flex flex-wrap items-center gap-x-7 gap-y-3'>
						<Button
							className='marketing-button min-h-13 px-6'
							render={<Link href={labels.primaryCTA.href} />}
						>
							{labels.primaryCTA.label}
							<ArrowRightIcon className='rtl-flip ms-3' aria-hidden />
						</Button>
						<Link href='#selected-work' className='editorial-link min-h-12'>
							{labels.secondaryCTA.label}
							<ArrowRightIcon className='rtl-flip size-4' aria-hidden />
						</Link>
					</div>
					<p className='mt-5 max-w-md text-sm leading-6 text-muted-foreground'>
						{copy.note}
					</p>
				</div>
				<TiltFigure className='hero-product-composition animate-rise animate-rise-delay-2 relative min-w-0'>
					<div className='product-aura' aria-hidden />
					<div className='hero-main-screen'>
						<ProductFrame
							src='/images/projects/school-overview.webp'
							alt={
								locale === 'ar'
									? 'نظام روضة المدرسي يعرض السجلات والعمليات الأكاديمية'
									: 'Rawdah school management interface with academic records and operations overview'
							}
							label='Rawdah · School management'
							preload
							sizes='(min-width: 1280px) 720px, (min-width: 1024px) 55vw, (min-width: 640px) 85vw, 100vw'
						/>
					</div>
					<div className='hero-secondary-screen'>
						<ProductFrame
							src='/images/projects/growth-workspace.webp'
							alt={
								locale === 'ar'
									? 'لوحة عمليات النمو والمبيعات الداخلية لـ Luxa'
									: 'Luxa internal growth and sales operations workspace'
							}
							label='Luxa · Growth operations'
							sizes='(min-width: 1024px) 380px, 55vw'
						/>
					</div>
					<figcaption className='hero-proof-caption text-xs leading-5 text-muted-foreground'>
						{copy.proof}
					</figcaption>
				</TiltFigure>
			</Container>
		</header>
	);
}
