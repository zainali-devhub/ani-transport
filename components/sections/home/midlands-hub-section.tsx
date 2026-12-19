import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, MapPinIcon, RouteIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface CorridorRow {
  code: string
  label: string
}

interface MidlandsHubSectionProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

const motorwayCorridors: CorridorRow[] = [
  { code: "M6 / M5", label: "North West, Midlands & South West Spine" },
  { code: "M54 / M42", label: "West Midlands Industrial & Shropshire Link" },
  { code: "M1 / M40", label: "London, South East & East Midlands Corridor" },
  { code: "M62 / A1", label: "Yorkshire, Humber & Northern Freight Belt" },
]

export function MidlandsHubSection({
  data,
  settings,
}: MidlandsHubSectionProps) {
  const name = settings?.name ?? siteConfig.name
  const city = settings?.address.city ?? siteConfig.address.city
  const postcode = settings?.address.postcode ?? siteConfig.address.postcode
  const street = settings?.address.street ?? siteConfig.address.street
  const region = settings?.address.region ?? siteConfig.address.region

  const image = String(data?.image || "/images/contract-haulage.jpg")
  const imageAlt = String(
    data?.imageAlt ||
      "Articulated curtainsider lorry positioned at modern UK warehouse bay"
  )
  const badge = String(data?.badge || "Central UK Geography")
  const headline = String(
    data?.headline || "Positioned at the Heart of the UK Motorway Network."
  )
  const description = String(
    data?.description ||
      `Based in Wolverhampton alongside Birmingham and the West Midlands manufacturing belt, ${name} sits within immediate reach of the country's primary freight corridors — enabling agile regional collections and nationwide B2B haulage.`
  )
  const corridors: CorridorRow[] =
    Array.isArray(data?.corridors) && data.corridors.length > 0
      ? (data.corridors as CorridorRow[])
      : motorwayCorridors

  return (
    <section className="section-pad border-y bg-steel-surface/65">
      <div className="site-container grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="relative lg:col-span-6">
          <div className="relative aspect-16/10 w-full overflow-hidden rounded-2xl border bg-muted shadow-md">
            {image && (
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            )}
          </div>

          <div className="mt-4 rounded-xl border bg-card p-5 shadow-lg sm:absolute sm:right-5 sm:bottom-5 sm:mt-0 sm:max-w-xs">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-signal">
              <MapPinIcon className="size-4" />
              <span>REGISTERED OPERATIONS HUB</span>
            </div>
            <p className="mt-1.5 font-heading text-lg font-bold text-foreground">
              {city}, {postcode}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {street}, {region}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-6">
          <div className="flex flex-col gap-3">
            <Badge variant="signal" className="w-fit">
              {badge}
            </Badge>
            <h2 className="type-h2 text-foreground">{headline}</h2>
            <p className="type-body text-muted-foreground">{description}</p>
          </div>

          <Separator />

          <div className="grid gap-4 sm:grid-cols-2">
            {corridors.map((corridor) => (
              <div
                key={corridor.code}
                className="flex items-start gap-3 rounded-xl border bg-steel-surface/70 p-4"
              >
                <RouteIcon className="mt-0.5 size-4 shrink-0 text-signal" />
                <div>
                  <p className="font-mono text-sm font-bold text-primary">
                    {corridor.code}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    {corridor.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              variant="default"
              size="lg"
              render={<Link href="/fleet#coverage" />}
              nativeButton={false}
            >
              View Fleet &amp; Regional Reach
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              render={<Link href="/about" />}
              nativeButton={false}
            >
              Company Credentials
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
