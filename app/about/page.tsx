import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { CompanyProfile } from "@/components/sections/about/company-profile"
import { FreightFaqs } from "@/components/sections/about/freight-faqs"
import { FreightCtaBanner } from "@/components/sections/shared/freight-cta-banner"
import { PageHero } from "@/components/sections/shared/page-hero"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsSnapshot()
  const page = cms.pages.find((p) => p.slug === "/about")
  return {
    title: page?.metaTitle || page?.navLabel || "About & Compliance",
    description:
      page?.metaDescription ||
      `Corporate registration details, Midlands freight focus, and operational FAQs for ${cms.settings.name} (Company No. ${cms.settings.companyNumber}).`,
  }
}

export default async function AboutPage() {
  const cms = await getCmsSnapshot()
  const page = cms.pages.find((p) => p.slug === "/about")
  if (page && !page.visible) notFound()

  const headerSec = cms.sections["about.header"]
  const profileSec = cms.sections["about.profile"]
  const faqsSec = cms.sections["about.faqs"]
  const ctaSec = cms.sections["about.cta"]

  const hData = headerSec?.data ?? {}
  const ctaData = ctaSec?.data ?? {}

  return (
    <main>
      {headerSec?.visible !== false && (
        <PageHero
          breadcrumbLabel={String(
            hData.breadcrumbLabel || page?.navLabel || "About & Compliance"
          )}
          eyebrow={String(hData.eyebrow || "Corporate Profile")}
          metaTag={
            hData.metaTag
              ? String(hData.metaTag)
              : `Co. No. ${cms.settings.companyNumber} · SIC ${cms.settings.sicCode}`
          }
          backgroundImage={String(
            hData.backgroundImage || "/images/contract-haulage.jpg"
          )}
          backgroundAlt={String(
            hData.backgroundAlt ||
              "Articulated curtainsider truck docked at UK distribution hub"
          )}
          title={String(
            hData.title ||
              "West Midlands Road Haulage Backed by Clear Accountability."
          )}
          description={String(
            hData.description ||
              `${cms.settings.name} is an England & Wales registered road freight company based in Wolverhampton, serving commercial B2B consignments across the United Kingdom.`
          )}
        />
      )}

      {profileSec?.visible !== false && (
        <CompanyProfile data={profileSec?.data} settings={cms.settings} />
      )}

      {faqsSec?.visible !== false && <FreightFaqs data={faqsSec?.data} />}

      {ctaSec?.visible !== false && (
        <FreightCtaBanner
          badge={String(ctaData.badge || "Start a Trade Enquiry")}
          title={String(
            ctaData.title || "Looking for a Dependable UK Haulage Partner?"
          )}
          description={String(
            ctaData.description ||
              "Contact our Wolverhampton office to request a one-off consignment quote or discuss ongoing commercial freight scheduling."
          )}
          settings={cms.settings}
        />
      )}
    </main>
  )
}
