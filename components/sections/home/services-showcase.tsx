import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, CheckIcon, LayersIcon } from "lucide-react"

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
import { coreServices, type FreightService } from "@/data/transport-data"

interface ServicesShowcaseProps {
  data?: Record<string, unknown>
}

export function ServicesShowcase({ data }: ServicesShowcaseProps) {
  const eyebrow = String(data?.eyebrow || "Commercial Haulage Capabilities")
  const headline = String(
    data?.headline || "End-to-End UK Road Freight Tailored to Commercial Schedules."
  )
  const ctaLabel = String(data?.ctaLabel || "Browse All Freight Packages")
  const ctaHref = String(data?.ctaHref || "/products")
  const services: FreightService[] =
    Array.isArray(data?.services) && data.services.length > 0
      ? (data.services as FreightService[])
      : coreServices

  const contractEyebrow = String(
    data?.contractEyebrow || "Dedicated B2B Contract Haulage"
  )
  const contractTitle = String(
    data?.contractTitle ||
      "Need Recurring Trade Routes or Scheduled Commercial Supply Runs?"
  )
  const contractDescription = String(
    data?.contractDescription ||
      "We work alongside wholesalers, manufacturers, and commercial suppliers operating across Wolverhampton, Birmingham, and the wider UK to arrange reliable recurring transport matched to your dispatch calendar."
  )

  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-3xl flex-col gap-3">
            <p className="type-eyebrow text-signal">{eyebrow}</p>
            <h2 className="type-h2 text-foreground">{headline}</h2>
          </div>
          {ctaLabel && (
            <Button
              variant="outline"
              size="lg"
              render={<Link href={ctaHref} />}
              nativeButton={false}
            >
              {ctaLabel}
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          )}
        </div>

        <div className="grid gap-7 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.id} className="justify-between">
              <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
                {service.image && (
                  <Image
                    src={service.image}
                    alt={service.imageAlt || service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover/card:scale-[1.03]"
                  />
                )}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <Badge className="bg-navy-deep/90 text-white backdrop-blur-xs">
                    {service.eyebrow}
                  </Badge>
                </div>
              </div>

              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                  <span className="font-mono text-xs font-medium text-primary">
                    {service.loadType}
                  </span>
                  <Badge variant="secondary">{service.bookingMode}</Badge>
                </div>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription className="type-body">
                  {service.summary}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
                  {(service.highlights ?? []).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckIcon className="mt-0.5 size-4 shrink-0 text-signal" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="justify-between">
                <Button
                  variant="ghost"
                  size="sm"
                  className="px-0 hover:bg-transparent hover:text-primary"
                  render={
                    <Link
                      href={`/products?category=${
                        service.id === "same-day-express"
                          ? "express-van"
                          : service.id === "dedicated-haulage"
                            ? "hgv-contract"
                            : "pallet-freight"
                      }`}
                    />
                  }
                  nativeButton={false}
                >
                  Package Options
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  render={<Link href={`/quote?service=${service.id}`} />}
                  nativeButton={false}
                >
                  Request Quote
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="grid items-center gap-8 rounded-2xl border bg-steel-surface p-7 md:p-10 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-8">
            <div className="flex items-center gap-2">
              <LayersIcon className="size-4 text-signal" />
              <span className="type-eyebrow text-primary">{contractEyebrow}</span>
            </div>
            <h3 className="type-h3 text-foreground">{contractTitle}</h3>
            <p className="type-body max-w-3xl text-muted-foreground">
              {contractDescription}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Button
              variant="default"
              size="lg"
              render={<Link href="/quote?service=contract-haulage" />}
              nativeButton={false}
            >
              Discuss Contract Freight
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
