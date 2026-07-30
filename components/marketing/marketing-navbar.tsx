'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon, MenuIcon } from 'lucide-react';

import { ExperienceControls } from '@/components/marketing/experience-controls';
import { Button } from '@/components/ui/button';
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/sheet';
import { funnelCopy, funnelNavigation } from '@/data/funnel';
import { localizedSite } from '@/data/localized';
import { site } from '@/data/site';
import { useLocale } from '@/lib/locale-context';

export function MarketingNavbar() {
	const [mobileOpen, setMobileOpen] = React.useState(false);
	const { locale, dir } = useLocale();
	const navigation = funnelNavigation[locale].main;
	const cta = localizedSite[locale].primaryCTA;
	const shortCta = funnelCopy[locale].booking.shortPrimary;
	const isArabic = locale === 'ar';

	return (
		<header className='sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl supports-backdrop-filter:bg-background/70'>
			<nav
				aria-label={isArabic ? 'التنقل الرئيسي' : 'Main navigation'}
				className='mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6'>
				<Link
					href='/'
					className='flex min-w-0 items-center gap-2.5 rounded-md text-base font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:text-lg'>
					<span
						aria-hidden
						className='relative inline-flex size-8 shrink-0 overflow-hidden rounded-lg bg-black ring-1 ring-primary/25 ring-inset'>
						<Image
							src='/images/luxa-logo.png'
							alt=''
							fill
							sizes='32px'
							className='object-contain p-1'
							priority
						/>
					</span>
					<span className='truncate'>{site.name}</span>
				</Link>

				<div className='hidden items-center gap-1 md:flex'>
					{navigation.map((item) => (
						<Button
							key={item.href}
							variant='ghost'
							className='text-sm text-muted-foreground hover:text-foreground'
							render={<Link href={item.href} />}>
							{item.label}
						</Button>
					))}
				</div>

				<div className='flex items-center gap-1.5 sm:gap-2'>
					<ExperienceControls className='hidden sm:flex' />
					<Button
						className='hidden h-10 px-3 text-xs font-semibold min-[390px]:inline-flex sm:h-9 sm:px-4 sm:text-sm'
						render={<Link href={cta.href} />}>
						<span className='sm:hidden'>{shortCta}</span>
						<span className='hidden sm:inline'>{cta.label}</span>
					</Button>

					<Sheet
						open={mobileOpen}
						onOpenChange={setMobileOpen}>
						<SheetTrigger
							render={
								<Button
									variant='outline'
									size='icon-lg'
									className='md:hidden'
									aria-label={isArabic ? 'افتح قائمة التنقل' : 'Open navigation menu'}
								/>
							}>
							<MenuIcon aria-hidden />
						</SheetTrigger>
						<SheetContent
							side={dir === 'rtl' ? 'left' : 'right'}
							className='w-full max-w-none gap-0 sm:max-w-sm'>
							<SheetHeader className='border-b border-border/70 px-5 py-4 pe-16'>
								<SheetTitle className='text-lg'>
									{isArabic ? 'التنقل' : 'Navigation'}
								</SheetTitle>
							</SheetHeader>
							<nav
								aria-label={isArabic ? 'تنقل الجوال' : 'Mobile navigation'}
								className='flex-1 px-4 py-5'>
								<ul className='space-y-1'>
									{navigation.map((item) => (
										<li key={item.href}>
											<Link
												href={item.href}
												onClick={() => setMobileOpen(false)}
												className='group flex min-h-12 items-center justify-between rounded-xl px-3 text-base font-semibold outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50'>
												{item.label}
												<ArrowRightIcon
													className='rtl-flip size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5'
													aria-hidden
												/>
											</Link>
										</li>
									))}
								</ul>
							</nav>
							<div className='safe-area-bottom space-y-4 border-t border-border/70 p-4'>
								<div className='flex items-center justify-between gap-3'>
									<p className='text-xs font-medium text-muted-foreground'>
										{isArabic ? 'اللغة والمظهر' : 'Language & theme'}
									</p>
									<ExperienceControls />
								</div>
								<Link
									href={cta.href}
									onClick={() => setMobileOpen(false)}
									className='flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground outline-none transition-colors hover:bg-primary/85 focus-visible:ring-3 focus-visible:ring-ring/50'>
									{cta.label}
									<ArrowRightIcon
										className='rtl-flip size-4'
										aria-hidden
									/>
								</Link>
							</div>
						</SheetContent>
					</Sheet>
				</div>
			</nav>
		</header>
	);
}
