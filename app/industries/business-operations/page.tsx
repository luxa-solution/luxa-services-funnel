import type { Metadata } from "next"

import { BookingCTA } from "@/components/marketing/booking-cta"
import { HeroSection } from "@/components/marketing/hero-section"
import { SectionWrapper } from "@/components/marketing/section-wrapper"
import { industries } from "@/data/industries"
import { site } from "@/data/site"

const industry = industries.find((item) => item.slug === "business-operations")!

export const metadata: Metadata = {
  title: industry.title,
  description: industry.summary,
}

export default function BusinessOperationsIndustryPage() {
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
        <BookingCTA description="Use the Platform Audit to identify the manual workflows and reporting gaps that deserve a custom tool." />
      </SectionWrapper>
    </>
  )
}
