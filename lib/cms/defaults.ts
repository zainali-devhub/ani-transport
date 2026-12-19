import {
  freightFaqs,
  operationalPrinciples,
} from "@/data/about-quote-data"
import { freightPackages } from "@/data/products-data"
import {
  standardVehicleClasses,
  ukRegionalCoverage,
} from "@/data/services-fleet-data"
import {
  complianceHighlights,
  coreServices,
  dispatchSteps,
  freightSectors,
  operationalAdvantages,
  operationalMetrics,
  ukPalletSpecs,
} from "@/data/transport-data"
import type {
  CmsPageConfig,
  CmsProductRecord,
  CmsSectionRecord,
  CmsSiteSettings,
} from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

export const defaultCmsSettings: CmsSiteSettings = {
  name: siteConfig.name,
  shortName: siteConfig.shortName,
  tagline: siteConfig.tagline,
  description: siteConfig.description,
  companyNumber: siteConfig.companyNumber,
  sicCode: siteConfig.sicCode,
  sicDescription: siteConfig.sicDescription,
  address: { ...siteConfig.address },
  contact: {
    phone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    hours: siteConfig.contact.hours,
  },
  branding: {
    logoLightUrl: "/images/logo-light.png",
    logoDarkUrl: "/images/logo-dark.png",
    headerCtaLabel: "Request Quote",
    headerCtaHref: "/quote",
    footerStatement: siteConfig.description,
    footerCtaLabel: "Request a Route Quotation",
    footerCtaHref: "/quote",
    copyrightNote: "Registered in England & Wales.",
  },
  socials: [],
  footerLinksTitle: "Freight Services",
  footerLinks: [
    {
      id: "fl-ani-1",
      label: "Palletised Freight & Distribution",
      href: "/products?category=pallet-freight",
      visible: true,
    },
    {
      id: "fl-ani-2",
      label: "Dedicated Commercial Haulage",
      href: "/products?category=hgv-contract",
      visible: true,
    },
    {
      id: "fl-ani-3",
      label: "Express Commercial Vans",
      href: "/products?category=express-van",
      visible: true,
    },
    {
      id: "fl-ani-4",
      label: "Vehicle Classes & UK Reach",
      href: "/fleet",
      visible: true,
    },
  ],
}

export const defaultCmsPages: CmsPageConfig[] = [
  {
    slug: "/",
    navLabel: "Home",
    metaTitle: `${siteConfig.name} | UK Road Freight & Commercial Haulage`,
    metaDescription: siteConfig.description,
    visible: true,
    sortOrder: 0,
  },
  {
    slug: "/products",
    navLabel: "Freight Packages",
    metaTitle: "Freight Packages",
    metaDescription: `Explore pallet freight spaces, dedicated express vans, HGV contract moves, and load restraint supplies at ${siteConfig.name} in Wolverhampton.`,
    visible: true,
    sortOrder: 1,
  },
  {
    slug: "/fleet",
    navLabel: "Fleet & Coverage",
    metaTitle: "Fleet & Coverage",
    metaDescription: `Commercial vehicle classes and Midlands-to-UK road freight coverage operated by ${siteConfig.name} (${siteConfig.address.postcode}).`,
    visible: true,
    sortOrder: 2,
  },
  {
    slug: "/about",
    navLabel: "About & Compliance",
    metaTitle: "About & Compliance",
    metaDescription: `Corporate registration details, Midlands freight focus, and operational FAQs for ${siteConfig.name} (Company No. ${siteConfig.companyNumber}).`,
    visible: true,
    sortOrder: 3,
  },
  {
    slug: "/quote",
    navLabel: "Request Quote",
    metaTitle: "Request Freight Quote",
    metaDescription: `Request a tailored UK road freight quotation from ${siteConfig.name} in Wolverhampton (${siteConfig.address.postcode}).`,
    visible: true,
    sortOrder: 4,
  },
]

const defaultCorridors = [
  { code: "M6 / M5", label: "North West, Midlands & South West Spine" },
  { code: "M54 / M42", label: "West Midlands Industrial & Shropshire Link" },
  { code: "M1 / M40", label: "London, South East & East Midlands Corridor" },
  { code: "M62 / A1", label: "Yorkshire, Humber & Northern Freight Belt" },
]

export const defaultCmsSections: CmsSectionRecord[] = [
  {
    id: "home.hero",
    pageSlug: "/",
    title: "Freight Hero Banner & Quick Route Launcher",
    description: "Main motorway hero photo, headline, CTAs & postcode quote launcher.",
    sortOrder: 0,
    visible: true,
    data: {
      badgeLocation: "Wolverhampton & West Midlands Hub",
      badgeSic: `SIC ${siteConfig.sicCode} · UK Road Freight`,
      headline: "Reliable Commercial Road Freight Across",
      headlineHighlight: "the UK.",
      description: `${siteConfig.name} supports UK businesses with palletised freight, dedicated point-to-point haulage, and urgent commercial transport from the West Midlands nationwide.`,
      primaryCtaLabel: "Request Freight Quote",
      primaryCtaHref: "/quote",
      secondaryCtaLabel: "Fleet & Coverage",
      secondaryCtaHref: "/fleet",
      heroImage: "/images/hero-freight.jpg",
      heroImageAlt:
        "Articulated UK commercial curtainsider lorry travelling along British motorway at dusk",
    },
  },
  {
    id: "home.metrics",
    pageSlug: "/",
    title: "Operational Performance Metrics Strip",
    description: "4-column operational credentials strip under the hero.",
    sortOrder: 1,
    visible: true,
    data: {
      items: operationalMetrics.map((m) => ({ ...m })),
    },
  },
  {
    id: "home.services",
    pageSlug: "/",
    title: "Commercial Haulage Capabilities Showcase",
    description: "3 freight services cards + scheduled contract haulage strip.",
    sortOrder: 2,
    visible: true,
    data: {
      eyebrow: "Commercial Haulage Capabilities",
      headline: "End-to-End UK Road Freight Tailored to Commercial Schedules.",
      ctaLabel: "Browse All Freight Packages",
      ctaHref: "/products",
      services: coreServices.map((s) => ({ ...s })),
      contractEyebrow: "Recurring Contract Lanes",
      contractTitle: "Scheduled Weekly & Multi-Drop Wholesale Haulage.",
      contractDescription:
        "Need dependable recurring lorry or van capacity between West Midlands hubs and UK receiving bays? Configure a scheduled contract quote.",
    },
  },
  {
    id: "home.sectors",
    pageSlug: "/",
    title: "Commercial Sectors Supported Tabs",
    description: "Interactive B2B freight sectors tab switcher.",
    sortOrder: 3,
    visible: true,
    data: {
      eyebrow: "Commercial Sectors Supported",
      headline: "Freight Solutions Built Around Real B2B Supply Needs.",
      description:
        "From single-pallet wholesale consignments to dedicated commercial runs out of the West Midlands, we adapt transport planning to your cargo type and delivery schedule.",
      sectors: freightSectors.map((s) => ({ ...s })),
    },
  },
  {
    id: "home.palletGuide",
    pageSlug: "/",
    title: "UK Standard Pallet Formats Guide",
    description: "4 pallet footprint specs guiding quote preparation.",
    sortOrder: 4,
    visible: true,
    data: {
      eyebrow: "Consignment Preparation Guide",
      headline: "UK Standard Pallet Formats We Transport Every Day.",
      description:
        "Knowing your pallet footprint helps us match the right vehicle and provide an accurate quotation faster. Select a format below to start your freight quote.",
      specs: ukPalletSpecs.map((p) => ({ ...p })),
    },
  },
  {
    id: "home.midlandsHub",
    pageSlug: "/",
    title: "Midlands Hub & Motorway Corridors",
    description: "Dock photo paired with Wolverhampton hub & 4 UK corridors.",
    sortOrder: 5,
    visible: true,
    data: {
      image: "/images/contract-haulage.jpg",
      imageAlt:
        "Articulated curtainsider lorry positioned at modern UK warehouse bay",
      badge: "Central UK Geography",
      headline: "Positioned at the Heart of the UK Motorway Network.",
      description: `Based in Wolverhampton alongside Birmingham and the West Midlands manufacturing belt, ${siteConfig.name} sits within immediate reach of the country's primary freight corridors — enabling agile regional collections and nationwide B2B haulage.`,
      corridors: defaultCorridors.map((c) => ({ ...c })),
    },
  },
  {
    id: "home.dispatchProcess",
    pageSlug: "/",
    title: "4-Step Dispatch Operational Workflow",
    description: "Step-by-step operational journey from quote to delivery.",
    sortOrder: 6,
    visible: true,
    data: {
      eyebrow: "Structured Operational Workflow",
      headline:
        "From Quote Request to Signed Digital Delivery in Four Clear Steps.",
      description:
        "Every consignment is coordinated directly through our West Midlands dispatch desk with clear communication at every milestone.",
      steps: dispatchSteps.map((s) => ({ ...s })),
    },
  },
  {
    id: "home.whyDirect",
    pageSlug: "/",
    title: "Why Commercial Shippers Work With Us",
    description: "6 direct haulage advantage cards.",
    sortOrder: 7,
    visible: true,
    data: {
      eyebrow: "Why Commercial Shippers Work With Us",
      headline: "Practical UK Road Haulage Focused on Reliability & Clarity.",
      description:
        "Built for commercial buyers, warehouse managers, and wholesale suppliers who value straightforward communication and dependable execution.",
      items: operationalAdvantages.map((a) => ({ ...a })),
    },
  },
  {
    id: "home.complianceCta",
    pageSlug: "/",
    title: "Corporate Standards & Conversion Banner",
    description: "4 compliance highlight cards + bottom navy freight CTA banner.",
    sortOrder: 8,
    visible: true,
    data: {
      eyebrow: "Corporate & Operational Standards",
      headline: "Registered, Transparent & Accountable UK Haulage.",
      highlights: complianceHighlights.map((h) => ({ ...h })),
      ctaBadge: "Direct Midlands Dispatch",
      ctaHeadline: "Need Commercial Road Freight Across the UK?",
      ctaDescription: `Get a tailored freight quotation from ${siteConfig.name} — for palletised consignments, dedicated commercial loads, or recurring Midlands and UK trade lanes.`,
    },
  },
  {
    id: "products.header",
    pageSlug: "/products",
    title: "Freight Packages Page Header",
    description: "Hero banner on /products.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "Freight Packages",
      eyebrow: `SIC ${siteConfig.sicCode} · COMMERCIAL LOAD DIRECTORY`,
      metaTag: `${siteConfig.address.city} · ${siteConfig.address.postcode}`,
      title: "Pallet Allocations, Dedicated Charters & Load Supplies.",
      description:
        "Filter pallet spaces, same-day vans, HGV trailer loads, and Grade-A timber pallet supplies — then send your load manifest directly for commercial quoting.",
      backgroundImage: "/images/service-pallet.jpg",
      backgroundAlt:
        "Commercial wrapped UK pallet freight inside West Midlands haulage hub",
    },
  },
  {
    id: "products.directory",
    pageSlug: "/products",
    title: "Freight Packages Interactive Directory",
    description: "Navy dispatch search ribbon, category pills, pagination & manifest queue.",
    sortOrder: 1,
    visible: true,
    data: {
      searchPlaceholder:
        "Search freight package, pallet size, tail-lift, 18T...",
    },
  },
  {
    id: "products.cta",
    pageSlug: "/products",
    title: "Products Bottom CTA Banner",
    description: "CTA banner below freight packages catalogue.",
    sortOrder: 2,
    visible: true,
    data: {
      badge: "Custom Route Quoting",
      title: "Need Scheduled Multi-Drop Lanes or Full Trailer Pricing?",
      description:
        "Send your collection and destination UK postcodes to our Wolverhampton dispatch desk for an itemised road haulage quotation.",
    },
  },
  {
    id: "fleet.header",
    pageSlug: "/fleet",
    title: "Fleet & Coverage Page Header",
    description: "Hero banner on /fleet.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "Fleet & Coverage",
      eyebrow: "Fleet Classes & UK Network",
      metaTag: `${siteConfig.address.city} · ${siteConfig.address.postcode}`,
      title: "Right-Sized Commercial Vehicles & UK Motorway Reach.",
      description:
        "From agile express vans for urban drops to curtainsider rigids and articulated trailers, we align vehicle capacity and routing directly to your consignment.",
      backgroundImage: "/images/service-dedicated.jpg",
      backgroundAlt: "Commercial curtainsider lorry parked at UK depot",
    },
  },
  {
    id: "fleet.classes",
    pageSlug: "/fleet",
    title: "Commercial Vehicle Classes Guide",
    description: "Filterable vehicle class cards across vans, rigids & artics.",
    sortOrder: 1,
    visible: true,
    data: {
      eyebrow: "Vehicle Configuration Guide",
      headline:
        "Commercial Vehicle Classes Matched to Your Load & Site Access.",
      description:
        "When you submit a freight enquiry, our dispatch team recommends the most cost-effective UK commercial vehicle class based on your pallet count, weight, and loading bay access.",
      vehicles: standardVehicleClasses.map((v) => ({ ...v })),
    },
  },
  {
    id: "fleet.coverage",
    pageSlug: "/fleet",
    title: "UK Regional Motorway Coverage",
    description: "4-region motorway corridor grid covering UK haulage reach.",
    sortOrder: 2,
    visible: true,
    data: {
      eyebrow: "UK Regional Reach & Motorway Links",
      headline:
        "Central West Midlands Position Connecting Every Major UK Corridor.",
      description: `Operating from ${siteConfig.address.city} (${siteConfig.address.postcode}), our location sits at the heart of the UK motorway network for flexible Midlands and nationwide road haulage.`,
      regions: ukRegionalCoverage.map((r) => ({ ...r })),
    },
  },
  {
    id: "fleet.cta",
    pageSlug: "/fleet",
    title: "Fleet Bottom CTA Banner",
    description: "CTA banner below fleet & coverage.",
    sortOrder: 3,
    visible: true,
    data: {
      badge: "Vehicle & Route Planning",
      title: "Unsure Which Vehicle Class Suits Your Freight?",
      description:
        "Share your pallet dimensions, total load weight, and site unloading access — our dispatch team will match the right vehicle and quote your route.",
    },
  },
  {
    id: "about.header",
    pageSlug: "/about",
    title: "About & Compliance Page Header",
    description: "Hero banner on /about.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "About & Compliance",
      eyebrow: "Corporate Profile",
      metaTag: `Co. No. ${siteConfig.companyNumber} · SIC ${siteConfig.sicCode}`,
      title: "West Midlands Road Haulage Backed by Clear Accountability.",
      description: `${siteConfig.name} is an England & Wales registered road freight company based in Wolverhampton, serving commercial B2B consignments across the United Kingdom.`,
      backgroundImage: "/images/contract-haulage.jpg",
      backgroundAlt: "Articulated curtainsider truck docked at UK distribution hub",
    },
  },
  {
    id: "about.profile",
    pageSlug: "/about",
    title: "Company Profile & Official Registration",
    description: "Midlands freight operations story paired with Companies House card.",
    sortOrder: 1,
    visible: true,
    data: {
      eyebrow: "Midlands Freight Operations",
      headline:
        "Built in the West Midlands to Keep Commercial Supply Chains Moving.",
      description: `${siteConfig.name} is an England & Wales registered commercial road freight operator based in Wolverhampton, positioned beside Birmingham and the central UK motorway network. We focus on dependable B2B haulage — connecting wholesalers, manufacturers, and distribution centres with straightforward, quote-led road transport.`,
      image: "/images/service-dedicated.jpg",
      imageAlt: "ANI Transport commercial curtainsider truck at UK distribution yard",
      principles: operationalPrinciples.map((p) => ({ ...p })),
    },
  },
  {
    id: "about.faqs",
    pageSlug: "/about",
    title: "Booking & Quotation FAQ Accordion",
    description: "Common questions about road haulage booking & tail-lift access.",
    sortOrder: 2,
    visible: true,
    data: {
      eyebrow: "Frequently Asked Questions",
      headline: "Common Questions About Booking & Quotations.",
      description:
        "Clear answers on how we quote UK road haulage, handle site access, and coordinate single consignments or recurring trade lanes.",
      faqs: freightFaqs.map((f) => ({ ...f })),
    },
  },
  {
    id: "about.cta",
    pageSlug: "/about",
    title: "About Bottom CTA Banner",
    description: "CTA banner below About & FAQs.",
    sortOrder: 3,
    visible: true,
    data: {
      badge: "Start a Trade Enquiry",
      title: "Looking for a Dependable UK Haulage Partner?",
      description:
        "Contact our Wolverhampton office to request a one-off consignment quote or discuss ongoing commercial freight scheduling.",
    },
  },
  {
    id: "quote.header",
    pageSlug: "/quote",
    title: "Request Freight Quote Header",
    description: "Hero banner on /quote.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "Request Quote",
      eyebrow: "Freight Quotation & Dispatch",
      metaTag: `${siteConfig.address.city} · ${siteConfig.address.postcode}`,
      title: "Request a Tailored UK Road Freight Quotation.",
      description:
        "Share your collection and delivery postcodes, load specification, and site access needs — we'll prepare a straightforward haulage quote for your route.",
      backgroundImage: "/images/hero-freight.jpg",
      backgroundAlt: "UK commercial lorry travelling on motorway",
    },
  },
  {
    id: "quote.workspace",
    pageSlug: "/quote",
    title: "Quote Form & Wolverhampton Dispatch Card",
    description: "Freight quotation builder & verified dispatch office contact card.",
    sortOrder: 1,
    visible: true,
    data: {
      formTitle: "Request a Road Freight Quotation",
      submitLabel: "Prepare Freight Quote Brief",
    },
  },
]

export const defaultCmsProducts: CmsProductRecord[] = freightPackages.map(
  (item, idx) => ({
    ...item,
    visible: true,
    sortOrder: idx,
  })
)

export function cloneDefault<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}
