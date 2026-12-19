"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRightIcon,
  CheckCircle2Icon,
  MapPinIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { loadTypeOptions } from "@/data/transport-data"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface HeroSectionProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

export function HeroSection({ data, settings }: HeroSectionProps) {
  const router = useRouter()
  const [fromPostcode, setFromPostcode] = React.useState("")
  const [toPostcode, setToPostcode] = React.useState("")
  const [loadType, setLoadType] = React.useState<string | null>(null)

  const name = settings?.name ?? siteConfig.name
  const sicCode = settings?.sicCode ?? siteConfig.sicCode

  const badgeLocation = String(
    data?.badgeLocation || "Wolverhampton & West Midlands Hub"
  )
  const badgeSic = String(data?.badgeSic || `SIC ${sicCode} · UK Road Freight`)
  const headline = String(
    data?.headline || "Reliable Commercial Road Freight Across"
  )
  const headlineHighlight = String(data?.headlineHighlight || "the UK.")
  const description = String(
    data?.description ||
      `${name} supports UK businesses with palletised freight, dedicated point-to-point haulage, and urgent commercial transport from the West Midlands nationwide.`
  )
  const primaryCtaLabel = String(
    data?.primaryCtaLabel || "Request Freight Quote"
  )
  const primaryCtaHref = String(data?.primaryCtaHref || "/quote")
  const secondaryCtaLabel = String(
    data?.secondaryCtaLabel || "Fleet & Coverage"
  )
  const secondaryCtaHref = String(data?.secondaryCtaHref || "/fleet")
  const heroImage = String(data?.heroImage || "/images/hero-freight.jpg")
  const heroImageAlt = String(
    data?.heroImageAlt ||
      "Articulated UK commercial curtainsider lorry travelling along British motorway at dusk"
  )

  function handleQuickQuote(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (fromPostcode.trim()) params.set("from", fromPostcode.trim().toUpperCase())
    if (toPostcode.trim()) params.set("to", toPostcode.trim().toUpperCase())
    if (loadType) params.set("service", loadType)
    const query = params.toString()
    router.push(query ? `/quote?${query}` : "/quote")
  }

  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-navy-deep-foreground">
      <div className="relative aspect-16/9 w-full overflow-hidden md:hidden">
        {heroImage && (
          <Image
            src={heroImage}
            alt={heroImageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy-deep to-transparent"
        />
      </div>

      <div className="hidden md:block">
        {heroImage && (
          <Image
            src={heroImage}
            alt={heroImageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[68%_center] lg:object-center"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-deep/85 via-navy-deep/45 to-navy-deep/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-deep/80 to-transparent"
        />
      </div>

      <div className="site-container relative z-10 flex flex-col gap-10 pt-6 pb-12 md:pt-20 md:pb-14 lg:pt-24 lg:pb-16">
        <div className="flex max-w-3xl flex-col gap-5 xl:max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="signal">
              <MapPinIcon />
              {badgeLocation}
            </Badge>
            <Badge
              variant="outline"
              className="border-white/30 bg-navy-deep/50 font-mono text-white backdrop-blur-xs"
            >
              {badgeSic}
            </Badge>
          </div>

          <h1 className="type-display max-w-3xl text-balance text-white drop-shadow-xs xl:max-w-[50rem]">
            {headline}{" "}
            {headlineHighlight && (
              <span className="whitespace-nowrap">{headlineHighlight}</span>
            )}
          </h1>

          <p className="type-lead max-w-2xl text-white/90">{description}</p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            {primaryCtaLabel && (
              <Button
                variant="signal"
                size="xl"
                render={<Link href={primaryCtaHref} />}
                nativeButton={false}
              >
                {primaryCtaLabel}
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            )}
            {secondaryCtaLabel && (
              <Button
                variant="outline"
                size="xl"
                className="border-white/35 bg-navy-deep/45 text-white backdrop-blur-xs hover:bg-white/20 hover:text-white"
                render={<Link href={secondaryCtaHref} />}
                nativeButton={false}
              >
                {secondaryCtaLabel}
              </Button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-sm text-white/90">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2Icon className="size-4 shrink-0 text-signal" />
              Pallet &amp; Full-Load Haulage
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheckIcon className="size-4 shrink-0 text-signal" />
              Registered UK Operator
            </span>
            <span className="inline-flex items-center gap-2">
              <TruckIcon className="size-4 shrink-0 text-signal" />
              Direct Quote-Led Dispatch
            </span>
          </div>
        </div>

        <form
          onSubmit={handleQuickQuote}
          aria-label="Quick freight quote launcher"
          className="rounded-xl border border-white/15 bg-card/96 p-4 text-card-foreground shadow-2xl backdrop-blur-md md:p-5"
        >
          <div className="grid items-end gap-4 md:grid-cols-12">
            <div className="md:col-span-3">
              <Field>
                <FieldLabel htmlFor="hero-from-postcode">
                  Collection Postcode
                </FieldLabel>
                <Input
                  id="hero-from-postcode"
                  placeholder="e.g. WV10 0LG"
                  value={fromPostcode}
                  onChange={(e) => setFromPostcode(e.target.value)}
                />
              </Field>
            </div>

            <div className="md:col-span-3">
              <Field>
                <FieldLabel htmlFor="hero-to-postcode">
                  Delivery Postcode
                </FieldLabel>
                <Input
                  id="hero-to-postcode"
                  placeholder="e.g. B1 1AA"
                  value={toPostcode}
                  onChange={(e) => setToPostcode(e.target.value)}
                />
              </Field>
            </div>

            <div className="md:col-span-4">
              <Field>
                <FieldLabel htmlFor="hero-load-select">
                  Load / Service Type
                </FieldLabel>
                <Select
                  items={loadTypeOptions}
                  value={loadType}
                  onValueChange={(val) => setLoadType(val)}
                >
                  <SelectTrigger id="hero-load-select" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    <SelectGroup>
                      {loadTypeOptions.map((item) => (
                        <SelectItem
                          key={item.value ?? "placeholder"}
                          value={item.value}
                        >
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <div className="md:col-span-2">
              <Button type="submit" size="lg" className="h-11 w-full">
                Continue to Quote
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
