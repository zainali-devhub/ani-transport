"use client"

import Link from "next/link"
import { ArrowRightIcon, CheckCircle2Icon, PackageIcon, TruckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { freightSectors, type FreightSector } from "@/data/transport-data"

interface SectorsSectionProps {
  data?: Record<string, unknown>
}

export function SectorsSection({ data }: SectorsSectionProps) {
  const eyebrow = String(data?.eyebrow || "Commercial Sectors Supported")
  const headline = String(
    data?.headline || "Freight Solutions Built Around Real B2B Supply Needs."
  )
  const description = String(
    data?.description ||
      "From single-pallet wholesale consignments to dedicated commercial runs out of the West Midlands, we adapt transport planning to your cargo type and delivery schedule."
  )
  const sectors: FreightSector[] =
    Array.isArray(data?.sectors) && data.sectors.length > 0
      ? (data.sectors as FreightSector[])
      : freightSectors

  return (
    <section className="section-pad border-y bg-steel-surface/70">
      <div className="site-container flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-3xl flex-col gap-3">
            <p className="type-eyebrow text-signal">{eyebrow}</p>
            <h2 className="type-h2 text-foreground">{headline}</h2>
            <p className="type-body text-muted-foreground">{description}</p>
          </div>
          <Button
            variant="outline"
            size="lg"
            render={<Link href="/quote" />}
            nativeButton={false}
          >
            Request Custom Route Quote
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>

        <Tabs defaultValue={sectors[0]?.id} className="w-full gap-6">
          <TabsList>
            {sectors.map((sector) => (
              <TabsTrigger key={sector.id} value={sector.id}>
                {sector.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {sectors.map((sector) => (
            <TabsContent key={sector.id} value={sector.id}>
              <Card>
                <CardHeader className="border-b pb-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <Badge variant="signal">{sector.eyebrow}</Badge>
                    <span className="font-mono text-xs text-muted-foreground">
                      UK Commercial Road Freight · SIC 49410
                    </span>
                  </div>
                  <CardTitle className="pt-2 text-xl md:text-2xl">
                    {sector.title}
                  </CardTitle>
                  <CardDescription className="type-body max-w-3xl">
                    {sector.summary}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-6">
                  <div className="grid gap-8 md:grid-cols-2">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                        <PackageIcon className="size-4 text-signal" />
                        <span>Typical Consignments</span>
                      </div>
                      <Separator />
                      <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
                        {(sector.typicalCargo ?? []).map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                        <TruckIcon className="size-4 text-signal" />
                        <span>Operational Focus</span>
                      </div>
                      <Separator />
                      <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
                        {(sector.handlingFocus ?? []).map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-signal" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
