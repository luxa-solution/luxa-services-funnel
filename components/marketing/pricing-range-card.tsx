import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { PricingRange } from "@/types/marketing"

type PricingRangeCardProps = {
  pricingRange: PricingRange
}

export function PricingRangeCard({ pricingRange }: PricingRangeCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{pricingRange.name}</CardTitle>
        <CardDescription>{pricingRange.range}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm leading-6 text-muted-foreground">
          {pricingRange.description}
        </p>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {pricingRange.bestFor.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
