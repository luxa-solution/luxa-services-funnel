import Link from "next/link"

import { footerNavigation } from "@/data/navigation"
import { site } from "@/data/site"

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>
          {site.name} builds custom platforms for teams that have outgrown
          generic tools.
        </p>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-4">
          {footerNavigation.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
