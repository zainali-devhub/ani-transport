import type { Metadata } from "next"
import { Suspense } from "react"
import { notFound } from "next/navigation"

import { FreightPackagesCatalogue } from "@/components/sections/products/freight-packages-catalogue"
import { FreightCtaBanner } from "@/components/sections/shared/freight-cta-banner"
import { PageHero } from "@/components/sections/shared/page-hero"
import { Skeleton } from "@/components/ui/skeleton"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsSnapshot()
  const page = cms.pages.find((p) => p.slug === "/products")
  return {
    title: page?.metaTitle || page?.navLabel || "Freight Packages",
    description:
      page?.metaDescription ||
      `Explore pallet freight spaces, dedicated express vans, HGV contract moves, and load restraint supplies at ${cms.settings.name}.`,
  }
}

function FreightPackagesSkeleton() {
  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-8">
        <Skeleton className="h-44 w-full rounded-3xl" />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <Skeleton key={idx} className="h-96 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    </section>
  )
}

export default async function ProductsPage() {
  const cms = await getCmsSnapshot()
  const page = cms.pages.find((p) => p.slug === "/products")
  if (page && !page.visible) notFound()

  const headerSec = cms.sections["products.header"]
  const dirSec = cms.sections["products.directory"]
  const ctaSec = cms.sections["products.cta"]

  const hData = headerSec?.data ?? {}
  const ctaData = ctaSec?.data ?? {}

  return (
    <main>
      {headerSec?.visible !== false && (
        <PageHero
          breadcrumbLabel={String(
            hData.breadcrumbLabel || page?.navLabel || "Freight Packages"
          )}
          eyebrow={String(
            hData.eyebrow ||
              `SIC ${cms.settings.sicCode} · COMMERCIAL LOAD DIRECTORY`
          )}
          metaTag={
            hData.metaTag
              ? String(hData.metaTag)
              : `${cms.settings.address.city} · ${cms.settings.address.postcode}`
          }
          title={String(
            hData.title ||
              "Pallet Allocations, Dedicated Charters & Load Supplies."
          )}
          description={String(
            hData.description ||
              "Filter pallet spaces, same-day vans, HGV trailer loads, and Grade-A timber pallet supplies — then send your load manifest directly for commercial quoting."
          )}
          backgroundImage={String(
            hData.backgroundImage || "/images/service-pallet.jpg"
          )}
          backgroundAlt={String(
            hData.backgroundAlt ||
              "Commercial wrapped UK pallet freight inside West Midlands haulage hub"
          )}
        />
      )}

      {dirSec?.visible !== false && (
        <Suspense fallback={<FreightPackagesSkeleton />}>
          <FreightPackagesCatalogue
            products={cms.products}
            data={dirSec?.data}
          />
        </Suspense>
      )}

      {ctaSec?.visible !== false && (
        <FreightCtaBanner
          badge={String(ctaData.badge || "Custom Route Quoting")}
          title={String(
            ctaData.title ||
              "Need Scheduled Multi-Drop Lanes or Full Trailer Pricing?"
          )}
          description={String(
            ctaData.description ||
              "Send your collection and destination UK postcodes to our Wolverhampton dispatch desk for an itemised road haulage quotation."
          )}
          settings={cms.settings}
        />
      )}
    </main>
  )
}
