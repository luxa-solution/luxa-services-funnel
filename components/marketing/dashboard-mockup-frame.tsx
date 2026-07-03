export function DashboardMockupFrame() {
  return (
    <div
      aria-label="Placeholder dashboard frame"
      className="grid gap-3 rounded-lg border border-border bg-card p-4"
    >
      <div className="h-3 w-28 rounded bg-muted" />
      <div className="grid gap-3 md:grid-cols-3">
        <div className="h-20 rounded border border-border bg-background" />
        <div className="h-20 rounded border border-border bg-background" />
        <div className="h-20 rounded border border-border bg-background" />
      </div>
      <div className="h-28 rounded border border-border bg-background" />
    </div>
  )
}
