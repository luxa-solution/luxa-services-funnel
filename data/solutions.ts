import type { Solution } from "@/types/marketing"

export const solutions: Solution[] = [
  {
    slug: "custom-lms",
    title: "Custom LMS Platforms",
    shortTitle: "Custom LMS",
    href: "/solutions/custom-lms",
    summary:
      "Learning platforms built around your cohorts, content model, admin workflows, and learner experience.",
    idealFor: ["Cohort programs", "Training portals", "Learner dashboards"],
  },
  {
    slug: "business-dashboards",
    title: "Business Dashboards",
    shortTitle: "Dashboards",
    href: "/solutions/business-dashboards",
    summary:
      "Decision surfaces that turn scattered operational data into a clear view of work, risk, and progress.",
    idealFor: ["Operations teams", "Leadership reporting", "Workflow visibility"],
  },
  {
    slug: "internal-tools",
    title: "Internal Tools",
    shortTitle: "Internal Tools",
    href: "/solutions/internal-tools",
    summary:
      "Role-based tools that replace manual coordination and give teams one reliable place to run work.",
    idealFor: ["Admin workflows", "Approvals", "Process automation"],
  },
  {
    slug: "saas-portals",
    title: "SaaS Portals",
    shortTitle: "SaaS Portals",
    href: "/solutions/saas-portals",
    summary:
      "Customer, partner, and admin portal experiences for founders who need a platform surface that supports growth.",
    idealFor: ["Customer portals", "Founder MVPs", "Admin consoles"],
  },
]
