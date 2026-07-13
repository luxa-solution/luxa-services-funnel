'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDownIcon, MenuIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/sheet';
import { localizedNavigation, localizedSite } from '@/data/localized';
import { site } from '@/data/site';
import { useLocale } from '@/lib/locale-context';
import { ExperienceControls } from './experience-controls';

export function MarketingNavbar() {
	const [mobileOpen, setMobileOpen] = React.useState(false);
	const { locale, dir } = useLocale();
	const mainNavigation = localizedNavigation[locale].main;
	const cta = localizedSite[locale].primaryCTA;
	const navLabel = locale === 'ar' ? 'التنقل الرئيسي' : 'Main navigation';
	const mobileNavLabel = locale === 'ar' ? 'تنقل الجوال' : 'Mobile navigation';
	const menuLabel =
		locale === 'ar' ? 'افتح قائمة التنقل' : 'Open navigation menu';
	const sheetTitle = locale === 'ar' ? 'التنقل' : 'Navigation';

	return (
		<header className='sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl supports-backdrop-filter:bg-background/60'>
			<div
				aria-hidden
				className='pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-primary/25 to-transparent'
			/>
			<nav
				aria-label={navLabel}
				className='mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-6'>
				<Link
					href='/'
					className='flex items-center gap-2.5 text-lg font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50 rounded-md'>
					<span
						aria-hidden
						className='relative inline-flex h-8 w-8 overflow-hidden rounded-lg ring-1 ring-primary/25 ring-inset'>
						<Image
							src='/images/luxa-logo.png'
							alt=''
							fill
							sizes='32px'
							className='object-contain p-1'
							priority
						/>
					</span>
					{site.name}
				</Link>

				{/* Desktop navigation */}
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

				<div className='flex items-center gap-2'>
					<ExperienceControls className='hidden sm:flex' />
					<Button
						className='hidden h-9 px-4 text-sm font-semibold shadow-[0_0_20px_-6px_rgba(56,189,248,0.55)] sm:inline-flex'
						render={<Link href={cta.href} />}>
						{cta.label}
					</Button>

					{/* Mobile menu */}
					<Sheet
						open={mobileOpen}
						onOpenChange={setMobileOpen}>
						<SheetTrigger
							render={
								<Button
									variant='outline'
									size='icon-lg'
									className='md:hidden'
									aria-label={menuLabel}
								/>
							}>
							<MenuIcon aria-hidden />
						</SheetTrigger>
						<SheetContent
							side={dir === 'rtl' ? 'left' : 'right'}
							className='w-full max-w-sm gap-0'>
							<SheetHeader className='border-b border-border/70'>
								<SheetTitle>{sheetTitle}</SheetTitle>
							</SheetHeader>
							<nav
								aria-label={mobileNavLabel}
								className='flex-1 overflow-y-auto p-4'>
								<ul className='space-y-6'>
									{mainNavigation.map((item) => (
										<li key={item.label}>
											{item.items ? (
												<>
													<p className='px-1 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase'>
														{item.label}
													</p>
													<ul className='mt-2 space-y-1'>
														{item.items.map((subItem) => (
															<li key={subItem.href}>
																<SheetClose
																	render={
																		<Link
																			href={subItem.href}
																			className='block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 outline-none'
																		/>
																	}>
																	{subItem.label}
																</SheetClose>
															</li>
														))}
													</ul>
												</>
											) : (
												<SheetClose
													render={
														<Link
															href={item.href}
															className='block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 outline-none'
														/>
													}>
													{item.label}
												</SheetClose>
											)}
										</li>
									))}
								</ul>
							</nav>
							<div className='safe-area-bottom space-y-3 border-t border-border/70 p-4'>
								<ExperienceControls />
								<SheetClose
									render={
										<Link
											href={cta.href}
											className='flex h-11 w-full items-center justify-center rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/80 focus-visible:ring-3 focus-visible:ring-ring/50 outline-none'
										/>
									}>
									{cta.label}
								</SheetClose>
							</div>
						</SheetContent>
					</Sheet>
				</div>
			</nav>
		</header>
	);
}
