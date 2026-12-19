export const siteConfig = {
  name: "ANI TRANSPORT B'HAM LTD",
  shortName: "ANI Transport",
  tagline: "Dedicated UK Road Freight & Midlands Commercial Haulage",
  description:
    "Reliable road freight transport, palletised distribution, and dedicated commercial haulage operating from Wolverhampton and Birmingham across the United Kingdom.",
  companyNumber: "14715550",
  sicCode: "49410",
  sicDescription: "Freight transport by road",
  address: {
    street: "140 Springfield Road",
    city: "Wolverhampton",
    region: "West Midlands",
    country: "United Kingdom",
    postcode: "WV10 0LG",
    full: "140 Springfield Road, Wolverhampton, United Kingdom, WV10 0LG",
  },
  contact: {
    phone: "",
    email: "",
    hours: "Scheduled UK Road Freight Operations",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Freight Packages", href: "/products" },
    { label: "Fleet & Coverage", href: "/fleet" },
    { label: "About & Compliance", href: "/about" },
    { label: "Request Quote", href: "/quote" },
  ],
} as const

export type SiteConfig = typeof siteConfig
