import type { Metadata } from "next"

import { CaseStudyCard } from "@/components/marketing/case-study-card"
import { HeroSection } from "@/components/marketing/hero-section"
import { SectionWrapper } from "@/components/marketing/section-wrapper"
import { caseStudies } from "@/data/case-studies"
import { site } from "@/data/site"

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Placeholder-safe qualitative Luxa case study outlines for future proof pages.",
}

export default function CaseStudiesPage() {
  return (
    <>
      <HeroSection
        eyebrow="Proof"
        title="Case study foundations"
        description="Qualitative proof placeholders for future Luxa stories, without invented metrics or unsupported claims."
        primaryCTA={site.primaryCTA}
      />
      <SectionWrapper className="grid gap-4 pt-0 md:grid-cols-3">
        {caseStudies.map((caseStudy) => (
          <CaseStudyCard key={caseStudy.slug} caseStudy={caseStudy} />
        ))}
      </SectionWrapper>
    </>
  )
}
