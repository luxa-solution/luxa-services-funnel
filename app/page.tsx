import type { Metadata } from "next";

import { BookingCTA } from "@/components/marketing/booking-cta";
import { HeroSection } from "@/components/marketing/hero-section";
import { SectionWrapper } from "@/components/marketing/section-wrapper";
import { SolutionCard } from "@/components/marketing/solution-card";
import { solutions } from "@/data/solutions";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Custom Platforms for Learning, Operations, and SaaS Teams",
  description:
    "Luxa helps teams plan and build custom LMS platforms, dashboards, internal tools, and SaaS portals.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection
        eyebrow="Luxa"
        title="Custom platforms for teams outgrowing generic tools."
        description="Luxa plans and builds learning platforms, dashboards, internal tools, and SaaS portals around the workflows that actually run your team."
        primaryCTA={site.primaryCTA}
        secondaryCTA={site.secondaryCTA}
      />
      <SectionWrapper className="space-y-6 pt-0">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight">
            Platform foundations
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            These placeholder cards define the main Luxa solution paths. The
            full homepage experience will build on this structure next.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {solutions.map((solution) => (
            <SolutionCard key={solution.slug} solution={solution} />
          ))}
        </div>
        <BookingCTA />
      </SectionWrapper>
    </>
  );
}
