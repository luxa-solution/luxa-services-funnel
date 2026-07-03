type Feature = {
  title: string
  description: string
}

type FeatureGridProps = {
  features: Feature[]
}

export function FeatureGrid({ features }: FeatureGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {features.map((feature) => (
        <article key={feature.title} className="rounded-lg border border-border p-5">
          <h2 className="text-base font-medium">{feature.title}</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {feature.description}
          </p>
        </article>
      ))}
    </div>
  )
}
