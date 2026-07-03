import type { CTA } from "@/types/marketing"

export const site = {
  name: "Luxa",
  description:
    "Luxa builds custom LMS platforms, dashboards, internal tools, and SaaS portals for teams that have outgrown generic software.",
  primaryCTA: {
    label: "Book a Platform Audit",
    href: "/audit",
  } satisfies CTA,
  secondaryCTA: {
    label: "View Case Studies",
    href: "/case-studies",
  } satisfies CTA,
  verticals: [
    "Luxa for Education",
    "Luxa for Healthcare Training",
    "Luxa for Business Operations",
    "Luxa for SaaS Founders",
  ],
} as const
