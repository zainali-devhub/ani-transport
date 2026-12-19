import { dispatchSteps, type DispatchStep } from "@/data/transport-data"

interface DispatchProcessProps {
  data?: Record<string, unknown>
}

export function DispatchProcess({ data }: DispatchProcessProps) {
  const eyebrow = String(data?.eyebrow || "Structured Operational Workflow")
  const headline = String(
    data?.headline ||
      "From Quote Request to Signed Digital Delivery in Four Clear Steps."
  )
  const description = String(
    data?.description ||
      "Every consignment is coordinated directly through our West Midlands dispatch desk with clear communication at every milestone."
  )
  const steps: DispatchStep[] =
    Array.isArray(data?.steps) && data.steps.length > 0
      ? (data.steps as DispatchStep[])
      : dispatchSteps

  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-12">
        <div className="flex max-w-3xl flex-col gap-3">
          <p className="type-eyebrow text-signal">{eyebrow}</p>
          <h2 className="type-h2 text-foreground">{headline}</h2>
          <p className="type-body text-muted-foreground">{description}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <div
              key={item.step}
              className="group relative flex flex-col justify-between gap-6 rounded-xl border bg-card p-6 transition-colors hover:border-primary/40"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-lg bg-primary font-mono text-sm font-bold text-primary-foreground">
                    {item.step}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {item.meta}
                  </span>
                </div>
                <h3 className="type-h3 text-foreground">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
              <div
                aria-hidden="true"
                className="h-1 w-12 rounded-full bg-signal/70 transition-all duration-300 group-hover:w-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
