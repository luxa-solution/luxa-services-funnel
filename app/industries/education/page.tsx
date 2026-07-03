import type { Metadata } from "next"

import { BookingCTA } from "@/components/marketing/booking-cta"
import { HeroSection } from "@/components/marketing/hero-section"
import { SectionWrapper } from "@/components/marketing/section-wrapper"
import { industries } from "@/data/industries"
import { site } from "@/data/site"

const industry = industries.find((item) => item.slug === "education")!

export const metadata: Metadata = {
  title: industry.title,
  description: industry.summary,
}

export default function EducationIndustryPage() {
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
        <BookingCTA description="Use the Platform Audit to map learner, instructor, and admin workflows before choosing what to build." />
      </SectionWrapper>
    </>
  )
}
