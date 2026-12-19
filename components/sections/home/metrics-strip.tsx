import { operationalMetrics, type FreightPillar } from "@/data/transport-data"

interface MetricsStripProps {
  data?: Record<string, unknown>
}

export function MetricsStrip({ data }: MetricsStripProps) {
  const items: FreightPillar[] =
    Array.isArray(data?.items) && data.items.length > 0
      ? (data.items as FreightPillar[])
      : operationalMetrics

  return (
    <section
      aria-label="Operational Performance Metrics"
      className="border-b bg-card"
    >
      <div className="site-container">
        <div className="grid divide-y sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {items.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col gap-1.5 py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0 lg:py-9"
            >
              <span className="font-heading text-2xl font-extrabold tracking-tight text-primary xl:text-3xl">
                {metric.value}
              </span>
              <span className="text-sm font-semibold text-foreground">
                {metric.label}
              </span>
              <span className="text-xs leading-relaxed text-muted-foreground">
                {metric.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
