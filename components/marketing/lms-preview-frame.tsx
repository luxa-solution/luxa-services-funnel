export function LMSPreviewFrame() {
  return (
    <div
      aria-label="Placeholder LMS preview frame"
      className="grid gap-3 rounded-lg border border-border bg-card p-4"
    >
      <div className="flex gap-2">
        <div className="h-3 w-16 rounded bg-muted" />
        <div className="h-3 w-20 rounded bg-muted" />
      </div>
      <div className="grid gap-3 md:grid-cols-[1fr_2fr]">
        <div className="h-32 rounded border border-border bg-background" />
        <div className="space-y-3 rounded border border-border bg-background p-4">
          <div className="h-3 w-3/4 rounded bg-muted" />
          <div className="h-3 w-1/2 rounded bg-muted" />
          <div className="h-12 rounded bg-muted/60" />
        </div>
      </div>
    </div>
  )
}
