import type { Metadata } from "next"

import { BookingCTA } from "@/components/marketing/booking-cta"
import { HeroSection } from "@/components/marketing/hero-section"
import { SectionWrapper } from "@/components/marketing/section-wrapper"
import { solutions } from "@/data/solutions"
import { site } from "@/data/site"

const solution = solutions.find((item) => item.slug === "saas-portals")!

export const metadata: Metadata = {
  title: solution.title,
  description: solution.summary,
}

export default function SaaSPortalsPage() {
  return (
    <>
      <HeroSection
        eyebrow="Solution"
        title={solution.title}
        description={solution.summary}
        primaryCTA={site.primaryCTA}
        secondaryCTA={site.secondaryCTA}
      />
      <SectionWrapper className="pt-0">
        <BookingCTA description="Use the Platform Audit to shape the customer, partner, or admin portal that supports your next SaaS milestone." />
      </SectionWrapper>
    </>
  )
}
