import Link from "next/link"
import { ArrowRightIcon, BoxIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ukPalletSpecs, type PalletSpec } from "@/data/transport-data"

interface PalletGuideSectionProps {
  data?: Record<string, unknown>
}

export function PalletGuideSection({ data }: PalletGuideSectionProps) {
  const eyebrow = String(data?.eyebrow || "Consignment Preparation Guide")
  const headline = String(
    data?.headline || "UK Standard Pallet Formats We Transport Every Day."
  )
  const description = String(
    data?.description ||
      "Knowing your pallet footprint helps us match the right vehicle and provide an accurate quotation faster. Select a format below to start your freight quote."
  )
  const specs: PalletSpec[] =
    Array.isArray(data?.specs) && data.specs.length > 0
      ? (data.specs as PalletSpec[])
      : ukPalletSpecs

  return (
    <section className="section-pad bg-background">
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
            render={<Link href="/products?category=pallet-freight" />}
            nativeButton={false}
          >
            Pallet Package Specs
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {specs.map((spec) => (
            <Card key={spec.id} className="justify-between">
              <CardHeader>
                <div className="flex items-center justify-between gap-2 pb-1">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary">
                    <BoxIcon className="size-5" />
                  </div>
                  <Badge variant="outline" className="font-mono text-[11px]">
                    {spec.badge}
                  </Badge>
                </div>
                <CardTitle className="pt-1 text-lg">{spec.name}</CardTitle>
                <p className="font-mono text-xs font-semibold text-signal">
                  {spec.dimensions}
                </p>
                <CardDescription className="pt-1 text-sm leading-relaxed">
                  {spec.summary}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="rounded-lg bg-muted/60 p-3 text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    Best suited:{" "}
                  </span>
                  {spec.bestFor}
                </div>
              </CardContent>

              <CardFooter>
                <Button
                  variant="secondary"
                  size="sm"
                  className="w-full"
                  render={<Link href="/quote?service=pallet-distribution" />}
                  nativeButton={false}
                >
                  Quote This Format
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
