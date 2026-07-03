import Link from "next/link"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Solution } from "@/types/marketing"

type SolutionCardProps = {
  solution: Solution
}

export function SolutionCard({ solution }: SolutionCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Link href={solution.href}>{solution.title}</Link>
        </CardTitle>
        <CardDescription>{solution.summary}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {solution.idealFor.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
