import Link from "next/link"

import { Button } from "@/components/ui/button"
import { mainNavigation } from "@/data/navigation"
import { site } from "@/data/site"

export function MarketingNavbar() {
  return (
    <header className="border-b border-border/70 bg-background/95">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-6"
      >
        <Link href="/" className="text-base font-semibold tracking-tight">
          {site.name}
        </Link>
        <div className="hidden items-center gap-5 text-sm text-muted-foreground md:flex">
          {mainNavigation.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </div>
        <Button size="sm" render={<Link href={site.primaryCTA.href} />}>
          {site.primaryCTA.label}
        </Button>
      </nav>
    </header>
  )
}
