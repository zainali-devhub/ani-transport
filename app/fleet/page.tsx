import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { FleetClasses } from "@/components/sections/fleet/fleet-classes"
import { UkCoverageGrid } from "@/components/sections/fleet/uk-coverage-grid"
import { FreightCtaBanner } from "@/components/sections/shared/freight-cta-banner"
import { PageHero } from "@/components/sections/shared/page-hero"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsSnapshot()
  const page = cms.pages.find((p) => p.slug === "/fleet")
  return {
    title: page?.metaTitle || page?.navLabel || "Fleet & Coverage",
    description:
      page?.metaDescription ||
      `Commercial vehicle classes and Midlands-to-UK road freight coverage operated by ${cms.settings.name} (${cms.settings.address.postcode}).`,
  }
}

export default async function FleetPage() {
  const cms = await getCmsSnapshot()
  const page = cms.pages.find((p) => p.slug === "/fleet")
  if (page && !page.visible) notFound()

  const headerSec = cms.sections["fleet.header"]
  const classesSec = cms.sections["fleet.classes"]
  const coverageSec = cms.sections["fleet.coverage"]
  const ctaSec = cms.sections["fleet.cta"]

  const hData = headerSec?.data ?? {}
  const ctaData = ctaSec?.data ?? {}

  return (
    <main>
      {headerSec?.visible !== false && (
        <PageHero
          breadcrumbLabel={String(
            hData.breadcrumbLabel || page?.navLabel || "Fleet & Coverage"
          )}
          eyebrow={String(hData.eyebrow || "Fleet Classes & UK Network")}
          metaTag={
            hData.metaTag
              ? String(hData.metaTag)
              : `${cms.settings.address.city} · ${cms.settings.address.postcode}`
          }
          backgroundImage={String(
            hData.backgroundImage || "/images/service-dedicated.jpg"
          )}
          backgroundAlt={String(
            hData.backgroundAlt ||
              "Commercial curtainsider lorry parked at UK depot"
          )}
          title={String(
            hData.title ||
              "Right-Sized Commercial Vehicles & UK Motorway Reach."
          )}
          description={String(
            hData.description ||
              "From agile express vans for urban drops to curtainsider rigids and articulated trailers, we align vehicle capacity and routing directly to your consignment."
          )}
        />
      )}

      {classesSec?.visible !== false && (
        <FleetClasses data={classesSec?.data} />
      )}

      {coverageSec?.visible !== false && (
        <UkCoverageGrid data={coverageSec?.data} settings={cms.settings} />
      )}

      {ctaSec?.visible !== false && (
        <FreightCtaBanner
          badge={String(ctaData.badge || "Vehicle & Route Planning")}
          title={String(
            ctaData.title || "Unsure Which Vehicle Class Suits Your Freight?"
          )}
          description={String(
            ctaData.description ||
              "Share your pallet dimensions, total load weight, and site unloading access — our dispatch team will match the right vehicle and quote your route."
          )}
          settings={cms.settings}
        />
      )}
    </main>
  )
}
