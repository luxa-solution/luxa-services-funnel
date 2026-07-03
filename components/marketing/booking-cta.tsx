import Link from "next/link"

import { Button } from "@/components/ui/button"
import { site } from "@/data/site"

type BookingCTAProps = {
  title?: string
  description?: string
}

export function BookingCTA({
  title = "Start with a Platform Audit",
  description = "Map the platform gap, clarify scope, and decide the smartest next build step.",
}: BookingCTAProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
        {description}
      </p>
      <Button className="mt-5" render={<Link href={site.primaryCTA.href} />}>
        {site.primaryCTA.label}
      </Button>
    </div>
  )
}
