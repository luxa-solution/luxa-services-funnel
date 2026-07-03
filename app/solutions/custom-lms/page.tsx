import type { Metadata } from "next"

import { BookingCTA } from "@/components/marketing/booking-cta"
import { HeroSection } from "@/components/marketing/hero-section"
import { SectionWrapper } from "@/components/marketing/section-wrapper"
import { solutions } from "@/data/solutions"
import { site } from "@/data/site"

const solution = solutions.find((item) => item.slug === "custom-lms")!

export const metadata: Metadata = {
  title: solution.title,
  description: solution.summary,
}

export default function CustomLMSPage() {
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
        <BookingCTA description="Use the Platform Audit to clarify learner roles, content structure, admin workflows, and the right LMS build scope." />
      </SectionWrapper>
    </>
  )
}
