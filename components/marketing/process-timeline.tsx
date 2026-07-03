type ProcessStep = {
  title: string
  description: string
}

type ProcessTimelineProps = {
  steps: ProcessStep[]
}

export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {steps.map((step, index) => (
        <li key={step.title} className="rounded-lg border border-border p-5">
          <p className="text-sm text-muted-foreground">Step {index + 1}</p>
          <h2 className="mt-2 text-base font-medium">{step.title}</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  )
}
