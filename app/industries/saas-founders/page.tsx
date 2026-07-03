import type { Metadata } from "next"

import { BookingCTA } from "@/components/marketing/booking-cta"
import { HeroSection } from "@/components/marketing/hero-section"
import { SectionWrapper } from "@/components/marketing/section-wrapper"
import { industries } from "@/data/industries"
import { site } from "@/data/site"

const industry = industries.find((item) => item.slug === "saas-founders")!

export const metadata: Metadata = {
  title: industry.title,
  description: industry.summary,
}

export default function SaaSFoundersIndustryPage() {
  return (
    <>
      <HeroSection
        eyebrow="Industry"
        title={industry.title}
        description={industry.summary}
        primaryCTA={site.primaryCTA}
        secondaryCTA={site.secondaryCTA}
      />
      <SectionWrapper className="pt-0">
        <BookingCTA description="Use the Platform Audit to define the portal, admin surface, or MVP workflow that should come next." />
      </SectionWrapper>
    </>
  )
}
