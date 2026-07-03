import type { Metadata } from "next"

import { BookingCTA } from "@/components/marketing/booking-cta"
import { HeroSection } from "@/components/marketing/hero-section"
import { SectionWrapper } from "@/components/marketing/section-wrapper"
import { site } from "@/data/site"

export const metadata: Metadata = {
  title: "Platform Audit",
  description:
    "Start a Luxa Platform Audit to clarify platform gaps, workflow needs, and the right build path.",
}

export default function AuditPage() {
  return (
    <>
      <HeroSection
        eyebrow="Platform Audit"
        title="Clarify what your platform should become."
        description="This route is ready for the future audit intake form. For now, it frames the conversion action without adding backend logic."
        primaryCTA={{ label: "Book the Audit Call", href: "/book-call" }}
        secondaryCTA={site.secondaryCTA}
      />
      <SectionWrapper className="pt-0">
        <BookingCTA
          title="Audit form placeholder"
          description="The next phase can add the intake fields, qualification logic, confirmation state, and future integrations."
        />
      </SectionWrapper>
    </>
  )
}
