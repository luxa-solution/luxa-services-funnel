import type { Metadata } from "next"

import { BookingCTA } from "@/components/marketing/booking-cta"
import { SectionWrapper } from "@/components/marketing/section-wrapper"
import { Badge } from "@/components/ui/badge"
import { caseStudies } from "@/data/case-studies"

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return caseStudies.map((caseStudy) => ({ slug: caseStudy.slug }))
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params
  const caseStudy = caseStudies.find((item) => item.slug === slug)

  return {
    title: caseStudy?.title ?? "Case Study Draft",
    description:
      caseStudy?.summary ??
      "A Luxa case study draft placeholder for future proof content.",
  }
}

export default async function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const { slug } = await params
  const caseStudy = caseStudies.find((item) => item.slug === slug)

  return (
    <SectionWrapper className="space-y-8">
      <div className="max-w-3xl space-y-4">
        <Badge variant="outline">{caseStudy?.industry ?? "Draft"}</Badge>
        <h1 className="text-4xl font-semibold tracking-tight">
          {caseStudy?.title ?? "Case study draft"}
        </h1>
        <p className="text-lg leading-8 text-muted-foreground">
          {caseStudy?.summary ??
            `This placeholder route is ready for the future ${slug} case study.`}
        </p>
      </div>
      <section aria-labelledby="outcomes-heading" className="space-y-3">
        <h2 id="outcomes-heading" className="text-xl font-semibold">
          Qualitative outcomes
        </h2>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {(caseStudy?.outcomes ?? [
            "Client context to be documented.",
            "Platform approach to be documented.",
            "Qualitative outcome to be documented.",
          ]).map((outcome) => (
            <li key={outcome}>{outcome}</li>
          ))}
        </ul>
      </section>
      <BookingCTA />
    </SectionWrapper>
  )
}
