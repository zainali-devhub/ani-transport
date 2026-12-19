import { MapPinIcon, RouteIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ukRegionalCoverage,
  type UkRegionCoverage,
} from "@/data/services-fleet-data"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface UkCoverageGridProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

export function UkCoverageGrid({ data, settings }: UkCoverageGridProps) {
  const city = settings?.address.city ?? siteConfig.address.city
  const postcode = settings?.address.postcode ?? siteConfig.address.postcode

  const eyebrow = String(data?.eyebrow || "UK Regional Reach & Motorway Links")
  const headline = String(
    data?.headline ||
      "Central West Midlands Position Connecting Every Major UK Corridor."
  )
  const description = String(
    data?.description ||
      `Operating from ${city} (${postcode}), our location sits at the heart of the UK motorway network for flexible Midlands and nationwide road haulage.`
  )
  const regions: UkRegionCoverage[] =
    Array.isArray(data?.regions) && data.regions.length > 0
      ? (data.regions as UkRegionCoverage[])
      : ukRegionalCoverage

  return (
    <section
      id="coverage"
      className="scroll-mt-24 section-pad border-y bg-steel-surface/70"
    >
      <div className="site-container flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-3xl flex-col gap-3">
            <p className="type-eyebrow text-signal">{eyebrow}</p>
            <h2 className="type-h2 text-foreground">{headline}</h2>
            <p className="type-body text-muted-foreground">{description}</p>
          </div>
          <Badge variant="outline" className="w-fit font-mono text-xs">
            <MapPinIcon className="text-signal" />
            Hub: {postcode} · West Midlands
          </Badge>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {regions.map((item) => (
            <Card key={item.region}>
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                  <Badge variant="secondary" className="font-mono text-xs">
                    <RouteIcon />
                    {item.corridors}
                  </Badge>
                </div>
                <CardTitle>{item.region}</CardTitle>
                <CardDescription className="type-body">
                  {item.highlights}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border bg-muted/40 px-3.5 py-2.5">
                  <p className="font-mono text-[11px] text-muted-foreground uppercase">
                    Key Commercial Zones
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {item.hubExamples}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
