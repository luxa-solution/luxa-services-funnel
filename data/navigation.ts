import type { NavItem } from "@/types/marketing"

export const mainNavigation: NavItem[] = [
  {
    label: "Solutions",
    href: "/solutions/custom-lms",
    items: [
      { label: "Custom LMS Platforms", href: "/solutions/custom-lms" },
      { label: "Business Dashboards", href: "/solutions/business-dashboards" },
      { label: "Internal Tools", href: "/solutions/internal-tools" },
      { label: "SaaS Portals", href: "/solutions/saas-portals" },
    ],
  },
  {
    label: "Industries",
    href: "/industries/education",
    items: [
      { label: "Education", href: "/industries/education" },
      {
        label: "Healthcare Training",
        href: "/industries/healthcare-training",
      },
      {
        label: "Business Operations",
        href: "/industries/business-operations",
      },
      { label: "SaaS Founders", href: "/industries/saas-founders" },
    ],
  },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
]

export const footerNavigation: NavItem[] = [
  { label: "Platform Audit", href: "/audit" },
  { label: "Book a Call", href: "/book-call" },
  { label: "Case Studies", href: "/case-studies" },
]
