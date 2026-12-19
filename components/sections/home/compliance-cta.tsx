import Link from "next/link"
import { ArrowRightIcon, PhoneIcon, ShieldCheckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { complianceHighlights, type ComplianceItem } from "@/data/transport-data"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface ComplianceAndCtaProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

export function ComplianceAndCta({ data, settings }: ComplianceAndCtaProps) {
  const name = settings?.name ?? siteConfig.name
  const phone = settings?.contact.phone ?? siteConfig.contact.phone
  const hasPhone = Boolean(phone?.trim())

  const eyebrow = String(data?.eyebrow || "Corporate & Operational Standards")
  const headline = String(
    data?.headline || "Registered, Transparent & Accountable UK Haulage."
  )
  const highlights: ComplianceItem[] =
    Array.isArray(data?.highlights) && data.highlights.length > 0
      ? (data.highlights as ComplianceItem[])
      : complianceHighlights
  const ctaBadge = String(data?.ctaBadge || "Direct Midlands Dispatch")
  const ctaHeadline = String(
    data?.ctaHeadline || "Need Commercial Road Freight Across the UK?"
  )
  const ctaDescription = String(
    data?.ctaDescription ||
      `Get a tailored freight quotation from ${name} — for palletised consignments, dedicated commercial loads, or recurring Midlands and UK trade lanes.`
  )

  return (
    <section className="section-pad border-t bg-background">
      <div className="site-container flex flex-col gap-14">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex max-w-2xl flex-col gap-2.5">
              <p className="type-eyebrow text-signal">{eyebrow}</p>
              <h2 className="type-h2 text-foreground">{headline}</h2>
            </div>
            <Button
              variant="outline"
              render={<Link href="/about" />}
              nativeButton={false}
            >
              Company Credentials
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => (
              <Card key={item.title}>
                <CardHeader>
                  <div className="flex items-center justify-between gap-2 pb-1">
                    <ShieldCheckIcon className="size-5 text-signal" />
                    <Badge variant="outline" className="font-mono text-[11px]">
                      {item.code}
                    </Badge>
                  </div>
                  <CardTitle className="text-base md:text-lg">
                    {item.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-navy-deep p-8 text-navy-deep-foreground shadow-xl md:p-12 lg:p-14">
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 size-80 rounded-full bg-signal/15 blur-3xl"
          />
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-8">
              <Badge variant="signal" className="w-fit">
                {ctaBadge}
              </Badge>
              <h2 className="type-h1 text-white">{ctaHeadline}</h2>
              <p className="type-lead max-w-2xl text-white/75">
                {ctaDescription}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col xl:items-end">
              <Button
                variant="signal"
                size="xl"
                className="w-full xl:w-auto"
                render={<Link href="/quote" />}
                nativeButton={false}
              >
                Request Freight Quote
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
              {hasPhone ? (
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white xl:w-auto"
                  render={
                    <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} />
                  }
                  nativeButton={false}
                >
                  <PhoneIcon data-icon="inline-start" />
                  {phone}
                </Button>
              ) : (
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white xl:w-auto"
                  render={<Link href="/fleet" />}
                  nativeButton={false}
                >
                  Fleet &amp; Coverage
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
