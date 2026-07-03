import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { CaseStudy } from "@/types/marketing"

type CaseStudyCardProps = {
  caseStudy: CaseStudy
}

export function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
  return (
    <Card>
      <CardHeader>
        <Badge variant="outline">{caseStudy.industry}</Badge>
        <CardTitle>
          <Link href={caseStudy.href}>{caseStudy.title}</Link>
        </CardTitle>
        <CardDescription>{caseStudy.summary}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {caseStudy.outcomes.map((outcome) => (
            <li key={outcome}>{outcome}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
