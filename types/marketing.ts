export type CTA = {
  label: string
  href: string
}

export type NavItem = {
  label: string
  href: string
  items?: NavItem[]
}

export type Solution = {
  slug: string
  title: string
  shortTitle: string
  href: string
  summary: string
  idealFor: string[]
}

export type Industry = {
  slug: string
  title: string
  href: string
  summary: string
  commonNeeds: string[]
}

export type CaseStudy = {
  slug: string
  title: string
  href: string
  industry: string
  summary: string
  outcomes: string[]
}

export type PricingRange = {
  name: string
  range: string
  description: string
  bestFor: string[]
}

export type FAQ = {
  question: string
  answer: string
}
