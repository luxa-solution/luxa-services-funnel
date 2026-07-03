'use client';

import * as React from 'react';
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
import { mainNavigation } from '@/data/navigation';
import { site } from '@/data/site';

export function MarketingNavbar() {
	const [mobileOpen, setMobileOpen] = React.useState(false);

	return (
		<header className='sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md'>
			<nav
				aria-label='Main navigation'
				className='mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-6'>
				<Link
					href='/'
					className='flex items-center gap-2 text-lg font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50 rounded-md'>
					<span
						aria-hidden
						className='inline-flex size-6 items-center justify-center rounded-md bg-primary/15 font-mono text-xs font-bold text-primary'>
						L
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
					<Button
						className='hidden h-9 px-4 text-sm font-semibold sm:inline-flex'
						render={<Link href={site.primaryCTA.href} />}>
						{site.primaryCTA.label}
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
									aria-label='Open navigation menu'
								/>
							}>
							<MenuIcon aria-hidden />
						</SheetTrigger>
						<SheetContent
							side='right'
							className='w-full max-w-sm gap-0'>
							<SheetHeader className='border-b border-border/70'>
								<SheetTitle>Navigation</SheetTitle>
							</SheetHeader>
							<nav
								aria-label='Mobile navigation'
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
							<div className='border-t border-border/70 p-4'>
								<SheetClose
									render={
										<Link
											href={site.primaryCTA.href}
											className='flex h-11 w-full items-center justify-center rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/80 focus-visible:ring-3 focus-visible:ring-ring/50 outline-none'
										/>
									}>
									{site.primaryCTA.label}
								</SheetClose>
							</div>
						</SheetContent>
					</Sheet>
				</div>
			</nav>
		</header>
	);
}
