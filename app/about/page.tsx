import type { Metadata } from "next"

import { BookingCTA } from "@/components/marketing/booking-cta"
import { HeroSection } from "@/components/marketing/hero-section"
import { SectionWrapper } from "@/components/marketing/section-wrapper"
import { site } from "@/data/site"

export const metadata: Metadata = {
  title: "About",
  description:
    "Luxa is a custom platform partner for teams building learning, operations, and SaaS workflow systems.",
}

export default function AboutPage() {
  return (
    <>
      <HeroSection
        eyebrow="About Luxa"
        title="A platform partner for practical, high-leverage software."
        description="Luxa focuses on custom systems where generic tools create friction: learning platforms, operational dashboards, internal tools, and SaaS portals."
        primaryCTA={site.primaryCTA}
        secondaryCTA={site.secondaryCTA}
      />
      <SectionWrapper className="pt-0">
        <BookingCTA description="Bring the workflow problem. The audit turns it into a platform plan." />
      </SectionWrapper>
    </>
  )
}
