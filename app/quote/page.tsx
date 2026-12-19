import type { Metadata } from "next"
import { Suspense } from "react"
import { notFound } from "next/navigation"

import { DispatchDeskCard } from "@/components/sections/quote/dispatch-desk-card"
import { QuoteFormCard } from "@/components/sections/quote/quote-form-card"
import { PageHero } from "@/components/sections/shared/page-hero"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsSnapshot()
  const page = cms.pages.find((p) => p.slug === "/quote")
  return {
    title: page?.metaTitle || page?.navLabel || "Request Freight Quote",
    description:
      page?.metaDescription ||
      `Request a tailored UK road freight quotation from ${cms.settings.name} in Wolverhampton (${cms.settings.address.postcode}).`,
  }
}

function QuoteFormSkeleton() {
  return (
    <Card>
      <CardHeader className="gap-3">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-2/3" />
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-11 w-full" />
        </div>
        <Skeleton className="h-11 w-full" />
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-12 w-56" />
      </CardContent>
    </Card>
  )
}

export default async function QuotePage() {
  const cms = await getCmsSnapshot()
  const page = cms.pages.find((p) => p.slug === "/quote")
  if (page && !page.visible) notFound()

  const headerSec = cms.sections["quote.header"]
  const workspaceSec = cms.sections["quote.workspace"]
  const hData = headerSec?.data ?? {}

  return (
    <main>
      {headerSec?.visible !== false && (
        <PageHero
          breadcrumbLabel={String(
            hData.breadcrumbLabel || page?.navLabel || "Request Quote"
          )}
          eyebrow={String(hData.eyebrow || "Freight Quotation & Dispatch")}
          metaTag={
            hData.metaTag
              ? String(hData.metaTag)
              : `${cms.settings.address.city} · ${cms.settings.address.postcode}`
          }
          backgroundImage={String(
            hData.backgroundImage || "/images/hero-freight.jpg"
          )}
          backgroundAlt={String(
            hData.backgroundAlt || "UK commercial lorry travelling on motorway"
          )}
          title={String(
            hData.title || "Request a Tailored UK Road Freight Quotation."
          )}
          description={String(
            hData.description ||
              "Share your collection and delivery postcodes, load specification, and site access needs — we'll prepare a straightforward haulage quote for your route."
          )}
        />
      )}

      {workspaceSec?.visible !== false && (
        <section className="section-pad bg-background">
          <div className="site-container grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <Suspense fallback={<QuoteFormSkeleton />}>
                <QuoteFormCard settings={cms.settings} />
              </Suspense>
            </div>

            <div className="lg:col-span-4">
              <DispatchDeskCard settings={cms.settings} />
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
