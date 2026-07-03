import type { Metadata } from "next"

import { HeroSection } from "@/components/marketing/hero-section"
import { SectionWrapper } from "@/components/marketing/section-wrapper"
import { site } from "@/data/site"

export const metadata: Metadata = {
  title: "Book a Call",
  description:
    "Book a Luxa Platform Audit call to discuss custom platform needs and next steps.",
}

export default function BookCallPage() {
  return (
    <>
      <HeroSection
        eyebrow="Booking"
        title="Book a Platform Audit call."
        description="This placeholder page will later connect scheduling. The call should focus on fit, workflow pain, budget range, and next build scope."
        primaryCTA={site.primaryCTA}
        secondaryCTA={site.secondaryCTA}
      />
      <SectionWrapper className="pt-0">
        <section className="rounded-lg border border-border p-6">
          <h2 className="text-xl font-semibold tracking-tight">
            Scheduling placeholder
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Add the scheduling embed or booking integration in a later phase.
          </p>
        </section>
      </SectionWrapper>
    </>
  )
}
