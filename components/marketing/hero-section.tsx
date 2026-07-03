import Link from "next/link"

import { Button } from "@/components/ui/button"
import type { CTA } from "@/types/marketing"

type HeroSectionProps = {
  eyebrow?: string
  title: string
  description: string
  primaryCTA?: CTA
  secondaryCTA?: CTA
}

export function HeroSection({
  eyebrow,
  title,
  description,
  primaryCTA,
  secondaryCTA,
}: HeroSectionProps) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-6 py-20">
      {eyebrow ? (
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
          {eyebrow}
        </p>
      ) : null}
      <div className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-6xl">
          {title}
        </h1>
        <p className="text-lg leading-8 text-muted-foreground">{description}</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        {primaryCTA ? (
          <Button size="lg" render={<Link href={primaryCTA.href} />}>
            {primaryCTA.label}
          </Button>
        ) : null}
        {secondaryCTA ? (
          <Button size="lg" variant="outline" render={<Link href={secondaryCTA.href} />}>
            {secondaryCTA.label}
          </Button>
        ) : null}
      </div>
    </div>
  )
}
