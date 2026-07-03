import type { Metadata } from "next"

import { HeroSection } from "@/components/marketing/hero-section"
import { PricingRangeCard } from "@/components/marketing/pricing-range-card"
import { SectionWrapper } from "@/components/marketing/section-wrapper"
import { pricingRanges } from "@/data/pricing"
import { site } from "@/data/site"

export const metadata: Metadata = {
  title: "Pricing Guidance",
  description:
    "Luxa pricing guidance for audits, starter builds, focused platforms, and larger platform engagements.",
}

export default function PricingPage() {
  return (
    <>
      <HeroSection
        eyebrow="Pricing"
        title="Guidance ranges, not fixed packages."
        description="Luxa scopes platform work around workflows, roles, integrations, and launch expectations. The audit clarifies the right path before a build begins."
        primaryCTA={site.primaryCTA}
      />
      <SectionWrapper className="grid gap-4 pt-0 md:grid-cols-2">
        {pricingRanges.map((pricingRange) => (
          <PricingRangeCard
            key={pricingRange.name}
            pricingRange={pricingRange}
          />
        ))}
      </SectionWrapper>
    </>
  )
}
