'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon, ChevronDownIcon, MenuIcon } from 'lucide-react';

import { ExperienceControls } from '@/components/marketing/experience-controls';
import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/sheet';
import { localizedNavigation, localizedSite } from '@/data/localized';
import { site } from '@/data/site';
import { useLocale } from '@/lib/locale-context';

export function MarketingNavbar() {
	const [mobileOpen, setMobileOpen] = React.useState(false);
	const { locale, dir } = useLocale();
	const mainNavigation = localizedNavigation[locale].main;
	const cta = localizedSite[locale].primaryCTA;
	const isArabic = locale === 'ar';
	const closeMobileMenu = () => setMobileOpen(false);

	return (
		<header className='sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl supports-backdrop-filter:bg-background/65'>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-primary/25 to-transparent'
			/>
			<nav
				aria-label={isArabic ? 'التنقل الرئيسي' : 'Main navigation'}
				className='mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6'>
				<Link
					href='/'
					className='flex min-w-0 items-center gap-2.5 rounded-md text-base font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:text-lg'>
					<span
						aria-hidden
						className='bg-black relative inline-flex size-8 shrink-0 overflow-hidden rounded-lg ring-1 ring-primary/25 ring-inset'>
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
					{mainNavigation.map((item) =>
						item.items ? (
							<DropdownMenu key={item.label}>
								<DropdownMenuTrigger
									render={
										<Button
											variant='ghost'
											className='gap-1 text-sm text-muted-foreground hover:text-foreground'
										/>
									}>
									{item.label}
									<ChevronDownIcon
										className='size-3.5'
										aria-hidden
									/>
								</DropdownMenuTrigger>
								<DropdownMenuContent
									align='start'
									className='w-72 p-1.5'>
									{item.items.map((subItem) => (
										<DropdownMenuItem
											key={subItem.href}
											render={<Link href={subItem.href} />}
											className='flex-col items-start gap-0.5 rounded-lg px-3 py-2.5'>
											<span className='text-sm font-medium'>
												{subItem.label}
											</span>
											{subItem.description ? (
												<span className='text-xs text-muted-foreground'>
													{subItem.description}
												</span>
											) : null}
										</DropdownMenuItem>
									))}
								</DropdownMenuContent>
							</DropdownMenu>
						) : (
							<Button
								key={item.href}
								variant='ghost'
								className='text-sm text-muted-foreground hover:text-foreground'
								render={<Link href={item.href} />}>
								{item.label}
							</Button>
						),
					)}
				</div>

				<div className='flex items-center gap-1.5 sm:gap-2'>
					<ExperienceControls className='hidden sm:flex' />
					<Button
						className='hidden h-10 px-3 text-xs font-semibold min-[390px]:inline-flex sm:h-9 sm:px-4 sm:text-sm'
						render={<Link href={cta.href} />}>
						<span className='max-w-28 truncate sm:max-w-none'>{cta.label}</span>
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
									aria-label={
										isArabic ? 'افتح قائمة التنقل' : 'Open navigation menu'
									}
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
								<p className='text-sm text-muted-foreground'>
									{isArabic ? 'الحلول والموارد' : 'Solutions and resources'}
								</p>
							</SheetHeader>
							<nav
								aria-label={isArabic ? 'تنقل الجوال' : 'Mobile navigation'}
								className='flex-1 overscroll-contain overflow-y-auto px-3 py-4 sm:px-4'>
								<ul className='space-y-5'>
									{mainNavigation.map((item) => (
										<li key={item.label}>
											{item.items ? (
												<>
													<p className='px-3 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase'>
														{item.label}
													</p>
													<ul className='mt-2 space-y-1'>
														{item.items.map((subItem) => (
															<li key={subItem.href}>
																<Link
																	href={subItem.href}
																	onClick={closeMobileMenu}
																	className='group flex min-h-12 items-center justify-between gap-3 rounded-xl px-3 py-2.5 outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50'>
																	<span className='min-w-0'>
																		<span className='block text-sm font-semibold'>
																			{subItem.label}
																		</span>
																		{subItem.description ? (
																			<span className='mt-0.5 block line-clamp-2 text-xs leading-5 text-muted-foreground'>
																				{subItem.description}
																			</span>
																		) : null}
																	</span>
																	<ArrowRightIcon
																		className='rtl-flip size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5'
																		aria-hidden
																	/>
																</Link>
															</li>
														))}
													</ul>
												</>
											) : (
												<Link
													href={item.href}
													onClick={closeMobileMenu}
													className='flex min-h-12 items-center rounded-xl px-3 py-2.5 text-sm font-semibold outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50'>
													{item.label}
												</Link>
											)}
										</li>
									))}
								</ul>
							</nav>
							<div className='safe-area-bottom space-y-3 border-t border-border/70 bg-background/80 p-4'>
								<div className='flex items-center justify-between gap-3'>
									<p className='text-xs font-medium text-muted-foreground'>
										{isArabic ? 'اللغة والمظهر' : 'Language & theme'}
									</p>
									<ExperienceControls />
								</div>
								<Link
									href={cta.href}
									onClick={closeMobileMenu}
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
