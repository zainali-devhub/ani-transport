import Link from "next/link"
import { ArrowRightIcon, PhoneIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"
import type { CmsSiteSettings } from "@/lib/cms/types"

interface FreightCtaBannerProps {
  badge?: string
  title: string
  description: string
  ctaLabel?: string
  ctaHref?: string
  settings?: CmsSiteSettings
}

export function FreightCtaBanner({
  badge = "Direct Midlands Dispatch",
  title,
  description,
  ctaLabel = "Request Freight Quote",
  ctaHref = "/quote",
  settings,
}: FreightCtaBannerProps) {
  const activeSettings = settings ?? siteConfig
  const hasPhone = Boolean(activeSettings.contact.phone)

  return (
    <section className="section-pad-sm bg-background">
      <div className="site-container">
        <div className="relative overflow-hidden rounded-2xl bg-navy-deep p-8 text-navy-deep-foreground shadow-xl md:p-12 lg:p-14">
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 size-80 rounded-full bg-signal/15 blur-3xl"
          />
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-8">
              <Badge variant="signal" className="w-fit">
                {badge}
              </Badge>
              <h2 className="type-h1 text-white">{title}</h2>
              <p className="type-lead max-w-2xl text-white/75">{description}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col xl:items-end">
              <Button
                variant="signal"
                size="xl"
                className="w-full xl:w-auto"
                render={<Link href={ctaHref} />}
                nativeButton={false}
              >
                {ctaLabel}
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
              {hasPhone ? (
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white xl:w-auto"
                  render={
                    <a
                      href={`tel:${activeSettings.contact.phone.replace(/[^+\d]/g, "")}`}
                    />
                  }
                  nativeButton={false}
                >
                  <PhoneIcon data-icon="inline-start" />
                  {activeSettings.contact.phone}
                </Button>
              ) : (
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white xl:w-auto"
                  render={<Link href="/about" />}
                  nativeButton={false}
                >
                  Company Credentials
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
