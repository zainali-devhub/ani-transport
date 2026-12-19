import Image from "next/image"
import Link from "next/link"
import {
  ArrowRightIcon,
  Building2Icon,
  CheckCircle2Icon,
  FileTextIcon,
  MapPinIcon,
} from "lucide-react"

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
import { Separator } from "@/components/ui/separator"
import {
  operationalPrinciples,
  type OperationalPrinciple,
} from "@/data/about-quote-data"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface CompanyProfileProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

export function CompanyProfile({ data, settings }: CompanyProfileProps) {
  const name = settings?.name ?? siteConfig.name
  const companyNumber = settings?.companyNumber ?? siteConfig.companyNumber
  const sicCode = settings?.sicCode ?? siteConfig.sicCode
  const sicDescription = settings?.sicDescription ?? siteConfig.sicDescription
  const fullAddress = settings?.address.full ?? siteConfig.address.full

  const eyebrow = String(data?.eyebrow || "Midlands Freight Operations")
  const headline = String(
    data?.headline ||
      "Built in the West Midlands to Keep Commercial Supply Chains Moving."
  )
  const description = String(
    data?.description ||
      `${name} is an England & Wales registered commercial road freight operator based in Wolverhampton, positioned beside Birmingham and the central UK motorway network.`
  )
  const image = String(data?.image || "/images/service-dedicated.jpg")
  const imageAlt = String(
    data?.imageAlt ||
      "ANI Transport commercial curtainsider truck at UK distribution yard"
  )
  const principles: OperationalPrinciple[] =
    Array.isArray(data?.principles) && data.principles.length > 0
      ? (data.principles as OperationalPrinciple[])
      : operationalPrinciples

  return (
    <section className="section-pad bg-background">
      <div className="site-container grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <div className="flex flex-col gap-4">
            <p className="type-eyebrow text-signal">{eyebrow}</p>
            <h2 className="type-h2 text-foreground">{headline}</h2>
            <p className="type-body text-muted-foreground">{description}</p>
          </div>

          <div className="relative aspect-16/9 w-full overflow-hidden rounded-2xl border bg-muted">
            {image && (
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {principles.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-2 rounded-xl border bg-card p-5"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <CheckCircle2Icon className="size-4 shrink-0 text-signal" />
                  <span>{item.title}</span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <Card className="border-primary/20 shadow-md">
            <CardHeader className="border-b pb-5">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="signal">Verified Registration</Badge>
                <span className="font-mono text-xs text-muted-foreground">
                  England &amp; Wales
                </span>
              </div>
              <CardTitle className="pt-2 text-xl md:text-2xl">
                Official Company Credentials
              </CardTitle>
              <CardDescription>
                Registered corporate and classification details for {name}.
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-5 pt-2">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] text-muted-foreground uppercase">
                  Registered Company Name
                </span>
                <span className="flex items-center gap-2 text-base font-semibold text-foreground">
                  <Building2Icon className="size-4 shrink-0 text-primary" />
                  {name}
                </span>
              </div>

              <Separator />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[11px] text-muted-foreground uppercase">
                    Company Number
                  </span>
                  <span className="font-mono text-base font-bold text-primary">
                    {companyNumber}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[11px] text-muted-foreground uppercase">
                    SIC Classification
                  </span>
                  <span className="font-mono text-base font-bold text-foreground">
                    {sicCode}
                  </span>
                </div>
              </div>

              <Separator />

              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] text-muted-foreground uppercase">
                  Nature of Business (SIC)
                </span>
                <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <FileTextIcon className="size-4 shrink-0 text-signal" />
                  {sicCode} — {sicDescription}
                </span>
              </div>

              <Separator />

              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] text-muted-foreground uppercase">
                  Registered Office Address
                </span>
                <span className="flex items-start gap-2 text-sm text-foreground">
                  <MapPinIcon className="mt-0.5 size-4 shrink-0 text-signal" />
                  <span>{fullAddress}</span>
                </span>
              </div>
            </CardContent>

            <CardFooter className="flex-col items-stretch gap-3">
              <Button
                variant="signal"
                size="lg"
                className="w-full"
                render={<Link href="/quote" />}
                nativeButton={false}
              >
                Request Freight Quote
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
              <Button
                variant="outline"
                size="default"
                className="w-full"
                render={<Link href="/products" />}
                nativeButton={false}
              >
                Browse Freight Packages
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  )
}
