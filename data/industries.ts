import type { Industry } from "@/types/marketing"

export const industries: Industry[] = [
  {
    slug: "education",
    title: "Luxa for Education",
    href: "/industries/education",
    summary:
      "Custom learning and operations platforms for education teams with complex delivery models.",
    commonNeeds: ["Learner portals", "Cohort management", "Admin workflows"],
  },
  {
    slug: "healthcare-training",
    title: "Luxa for Healthcare Training",
    href: "/industries/healthcare-training",
    summary:
      "Training platforms that make learner progress, program delivery, and operational oversight easier to manage.",
    commonNeeds: ["Training delivery", "Progress visibility", "Coordinator tools"],
  },
  {
    slug: "business-operations",
    title: "Luxa for Business Operations",
    href: "/industries/business-operations",
    summary:
      "Dashboards and internal systems for operations teams replacing scattered manual processes.",
    commonNeeds: ["Workflow dashboards", "Internal tools", "Process clarity"],
  },
  {
    slug: "saas-founders",
    title: "Luxa for SaaS Founders",
    href: "/industries/saas-founders",
    summary:
      "Portal and platform builds for founders who need a sharper product surface before scaling further.",
    commonNeeds: ["Customer portals", "MVP workflows", "Admin experiences"],
  },
]
