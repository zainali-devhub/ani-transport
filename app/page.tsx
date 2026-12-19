import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ComplianceAndCta } from "@/components/sections/home/compliance-cta"
import { DispatchProcess } from "@/components/sections/home/dispatch-process"
import { HeroSection } from "@/components/sections/home/hero-section"
import { MetricsStrip } from "@/components/sections/home/metrics-strip"
import { MidlandsHubSection } from "@/components/sections/home/midlands-hub-section"
import { PalletGuideSection } from "@/components/sections/home/pallet-guide-section"
import { SectorsSection } from "@/components/sections/home/sectors-section"
import { ServicesShowcase } from "@/components/sections/home/services-showcase"
import { WhyDirectSection } from "@/components/sections/home/why-direct-section"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsSnapshot()
  const page = cms.pages.find((p) => p.slug === "/")
  return {
    title:
      page?.metaTitle ||
      `${cms.settings.name} | UK Road Haulage & Commercial Freight`,
    description: page?.metaDescription || cms.settings.description,
  }
}

export default async function HomePage() {
  const cms = await getCmsSnapshot()
  const page = cms.pages.find((p) => p.slug === "/")
  if (page && !page.visible) notFound()

  const show = (id: string) => cms.sections[id]?.visible !== false
  const data = (id: string) => cms.sections[id]?.data

  return (
    <main>
      {show("home.hero") && (
        <HeroSection data={data("home.hero")} settings={cms.settings} />
      )}
      {show("home.metrics") && <MetricsStrip data={data("home.metrics")} />}
      {show("home.services") && (
        <ServicesShowcase data={data("home.services")} />
      )}
      {show("home.sectors") && <SectorsSection data={data("home.sectors")} />}
      {show("home.palletGuide") && (
        <PalletGuideSection data={data("home.palletGuide")} />
      )}
      {show("home.midlandsHub") && (
        <MidlandsHubSection
          data={data("home.midlandsHub")}
          settings={cms.settings}
        />
      )}
      {show("home.dispatchProcess") && (
        <DispatchProcess data={data("home.dispatchProcess")} />
      )}
      {show("home.whyDirect") && (
        <WhyDirectSection data={data("home.whyDirect")} />
      )}
      {show("home.complianceCta") && (
        <ComplianceAndCta
          data={data("home.complianceCta")}
          settings={cms.settings}
        />
      )}
    </main>
  )
}
