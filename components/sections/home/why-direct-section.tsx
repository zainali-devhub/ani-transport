import { CheckCircle2Icon } from "lucide-react"

import {
  operationalAdvantages,
  type OperationalAdvantage,
} from "@/data/transport-data"

interface WhyDirectSectionProps {
  data?: Record<string, unknown>
}

export function WhyDirectSection({ data }: WhyDirectSectionProps) {
  const eyebrow = String(data?.eyebrow || "Why Commercial Shippers Work With Us")
  const headline = String(
    data?.headline ||
      "Practical UK Road Haulage Focused on Reliability & Clarity."
  )
  const description = String(
    data?.description ||
      "Built for commercial buyers, warehouse managers, and wholesale suppliers who value straightforward communication and dependable execution."
  )
  const items: OperationalAdvantage[] =
    Array.isArray(data?.items) && data.items.length > 0
      ? (data.items as OperationalAdvantage[])
      : operationalAdvantages

  return (
    <section className="section-pad border-t bg-steel-surface/60">
      <div className="site-container flex flex-col gap-10">
        <div className="flex max-w-3xl flex-col gap-3">
          <p className="type-eyebrow text-signal">{eyebrow}</p>
          <h2 className="type-h2 text-foreground">{headline}</h2>
          <p className="type-body text-muted-foreground">{description}</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-2.5 rounded-xl border bg-card p-6 transition-colors hover:border-primary/35"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2Icon className="size-5 shrink-0 text-signal" />
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
