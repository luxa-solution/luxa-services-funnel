import type { PricingRange } from "@/types/marketing"

export const pricingRanges: PricingRange[] = [
  {
    name: "Audit and Scope",
    range: "Exploratory",
    description:
      "For teams that need Luxa to map the platform opportunity before committing to a build.",
    bestFor: ["Unclear scope", "Multiple workflow pains", "Early platform planning"],
  },
  {
    name: "Starter Build",
    range: "$8k-$15k guidance",
    description:
      "A focused platform surface, prototype-quality internal tool, or tightly scoped workflow build.",
    bestFor: ["Single workflow", "Small portal", "Focused dashboard"],
  },
  {
    name: "Focused Platform",
    range: "$15k-$35k guidance",
    description:
      "A fuller platform build with multiple roles, workflows, and a more complete user experience.",
    bestFor: ["Custom LMS", "Internal operations system", "SaaS portal"],
  },
  {
    name: "Expanded Platform",
    range: "$35k+ guidance",
    description:
      "A larger platform effort with deeper workflow complexity, integrations, or expansion phases.",
    bestFor: ["Multi-role systems", "Integrated workflows", "Longer roadmap"],
  },
]
