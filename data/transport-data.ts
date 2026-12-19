export interface FreightPillar {
  value: string
  label: string
  detail: string
}

export interface FreightService {
  id: string
  title: string
  eyebrow: string
  summary: string
  image: string
  imageAlt: string
  loadType: string
  bookingMode: string
  highlights: string[]
}

export interface FreightSector {
  id: string
  label: string
  eyebrow: string
  title: string
  summary: string
  typicalCargo: string[]
  handlingFocus: string[]
}

export interface DispatchStep {
  step: string
  title: string
  description: string
  meta: string
}

export interface ComplianceItem {
  title: string
  code: string
  description: string
}

export const operationalMetrics: FreightPillar[] = [
  {
    value: "Wolverhampton",
    label: "West Midlands Base",
    detail: "Registered operations hub at WV10 0LG serving Birmingham & beyond",
  },
  {
    value: "SIC 49410",
    label: "Freight Transport by Road",
    detail: "Dedicated UK commercial road haulage & cargo movement",
  },
  {
    value: "UK Mainland",
    label: "Regional & National Routes",
    detail: "Flexible collections across the Midlands and nationwide lanes",
  },
  {
    value: "Quote-Led",
    label: "Tailored Load Pricing",
    detail: "Clear route-based quotations matched to your exact consignment",
  },
]

export const coreServices: FreightService[] = [
  {
    id: "pallet-distribution",
    title: "Palletised Freight & Distribution",
    eyebrow: "Pallet Haulage",
    summary:
      "Structured transport for standard, Euro, and oversized pallets between warehouses, wholesalers, and commercial receiving bays across the UK.",
    image: "/images/service-pallet.jpg",
    imageAlt: "Shrink-wrapped pallets loaded into a UK curtain-sider lorry",
    loadType: "Single & Multi-Pallet",
    bookingMode: "Scheduled Routes",
    highlights: [
      "Careful handling from loading bay to destination",
      "Suitable for wholesale stock, boxed goods & wrapped pallets",
      "Coordinated collection and delivery windows",
    ],
  },
  {
    id: "dedicated-haulage",
    title: "Dedicated Commercial Road Haulage",
    eyebrow: "Point-to-Point",
    summary:
      "Direct road transport dedicated to your consignment from collection point to final destination, reducing unnecessary transfers and handling.",
    image: "/images/service-dedicated.jpg",
    imageAlt: "Commercial white and navy curtainsider truck at UK depot",
    loadType: "Full & Part Loads",
    bookingMode: "Direct Transit",
    highlights: [
      "Direct point-to-point transport without multiple hub stops",
      "Ideal for time-sensitive or high-priority commercial cargo",
      "Single point of contact from booking through delivery",
    ],
  },
  {
    id: "same-day-express",
    title: "Urgent & Express Commercial Vans",
    eyebrow: "Rapid Dispatch",
    summary:
      "Fast-response commercial van transport for urgent consignments, retail restocks, and direct deliveries requiring immediate scheduling.",
    image: "/images/service-sameday.jpg",
    imageAlt: "Commercial Luton box van ready for dispatch outside warehouse bay",
    loadType: "Boxed & Urgent Loads",
    bookingMode: "Direct Dispatch",
    highlights: [
      "Flexible scheduling for urgent B2B dispatch requests",
      "Protected enclosed load space for sensitive commercial goods",
      "Direct route planning from Wolverhampton & Birmingham",
    ],
  },
]

export const freightSectors: FreightSector[] = [
  {
    id: "wholesale-fmcg",
    label: "Wholesale & Distribution",
    eyebrow: "B2B Supply Chains",
    title: "Reliable Stock Movement for Wholesalers & Cash-and-Carry",
    summary:
      "Supporting UK wholesalers and distributors with consistent road transport between supplier depots, regional hubs, and trade customers.",
    typicalCargo: [
      "Palletised ambient goods & packaged stock",
      "Case-lot commercial merchandise",
      "Multi-carton warehouse transfers",
    ],
    handlingFocus: [
      "Clean, weather-protected load compartments",
      "Coordinated bay arrival times",
      "Reliable recurring or ad-hoc scheduling",
    ],
  },
  {
    id: "manufacturing",
    label: "Manufacturing & Trade",
    eyebrow: "Industrial Freight",
    title: "Component & Finished-Goods Haulage Across the Midlands",
    summary:
      "Positioned in the West Midlands industrial corridor to move raw inputs, boxed hardware, and finished commercial stock reliably.",
    typicalCargo: [
      "Industrial components & packaged machinery",
      "Hardware, trade materials & crated goods",
      "Factory-to-warehouse bulk consignments",
    ],
    handlingFocus: [
      "Proper strapping & load restraint practices",
      "Direct point-to-point transport options",
      "Clear communication with dispatch teams",
    ],
  },
  {
    id: "retail-fulfilment",
    label: "Retail & Commercial",
    eyebrow: "Store & Hub Replenishment",
    title: "Scheduled Replenishment for Stores & Distribution Centres",
    summary:
      "Dependable road freight connecting regional stockrooms with retail premises, commercial outlets, and business parks.",
    typicalCargo: [
      "Packaged retail inventory & display stock",
      "Seasonal replenishment consignments",
      "Inter-branch stock transfers",
    ],
    handlingFocus: [
      "Punctual route execution",
      "Careful unloading coordination",
      "Flexible vehicle sizing based on consignment",
    ],
  },
  {
    id: "commercial-express",
    label: "Ad-Hoc & Contract",
    eyebrow: "Flexible Operations",
    title: "Single-Job Bookings or Ongoing Commercial Transport",
    summary:
      "Whether you need one urgent vehicle movement or a dependable partner for weekly commercial runs, we tailor capacity around your schedule.",
    typicalCargo: [
      "Urgent point-to-point commercial deliveries",
      "Overflow freight during peak trading periods",
      "Scheduled weekly B2B trade lanes",
    ],
    handlingFocus: [
      "Transparent quote before dispatch",
      "Dedicated UK-registered transport operator",
      "Direct contact with our Wolverhampton office",
    ],
  },
]

export const dispatchSteps: DispatchStep[] = [
  {
    step: "01",
    title: "Share Route & Load Details",
    description:
      "Send your collection and delivery postcodes, load type, approximate weight, and preferred collection date.",
    meta: "Simple quote intake",
  },
  {
    step: "02",
    title: "Receive Tailored Quotation",
    description:
      "Our team reviews the route and consignment requirements and confirms pricing and scheduling availability.",
    meta: "Clear upfront pricing",
  },
  {
    step: "03",
    title: "Scheduled Collection & Transit",
    description:
      "Once confirmed, your goods are collected as scheduled and transported securely along the planned UK route.",
    meta: "Direct road haulage",
  },
  {
    step: "04",
    title: "Delivery & Handover",
    description:
      "Freight is delivered to the receiving site with clear confirmation so your operations stay on track.",
    meta: "Completed delivery",
  },
]

export const complianceHighlights: ComplianceItem[] = [
  {
    title: "Registered UK Company",
    code: "Co. 14715550",
    description:
      "ANI TRANSPORT B'HAM LTD is officially incorporated in England & Wales with transparent corporate records.",
  },
  {
    title: "Road Freight Specialist",
    code: "SIC 49410",
    description:
      "Focused exclusively on commercial freight transport by road for B2B clients across the UK.",
  },
  {
    title: "West Midlands Base",
    code: "WV10 0LG",
    description:
      "Registered office in Wolverhampton with direct access to Birmingham and central UK motorway links.",
  },
  {
    title: "Quote-First Transparency",
    code: "No Guesswork",
    description:
      "Every booking starts with an agreed route quotation and clear schedule before dispatch.",
  },
]

export const loadTypeOptions = [
  { label: "Select load / service type", value: null },
  { label: "Palletised Freight (Standard / Euro)", value: "pallet-distribution" },
  { label: "Dedicated Commercial Load (FTL / LTL)", value: "dedicated-haulage" },
  { label: "Urgent / Express Van Consignment", value: "same-day-express" },
  { label: "Recurring Contract / Multi-Drop", value: "contract-haulage" },
]

export interface PalletSpec {
  id: string
  name: string
  dimensions: string
  badge: string
  summary: string
  bestFor: string
}

export const ukPalletSpecs: PalletSpec[] = [
  {
    id: "quarter-pallet",
    name: "Quarter / Compact Consignment",
    dimensions: "1200 × 1000 mm · Low Height",
    badge: "Small Batch",
    summary:
      "Compact palletised or boxed trade loads suited to retail restocks and light commercial deliveries.",
    bestFor: "Small boxed wholesale orders & urgent van loads",
  },
  {
    id: "half-pallet",
    name: "Half UK Pallet",
    dimensions: "1200 × 1000 mm · Mid Height",
    badge: "Popular B2B",
    summary:
      "Balanced mid-height pallet format ideal for regional suppliers shipping medium stock quantities.",
    bestFor: "Cash-and-carry stock, packaged goods & cartons",
  },
  {
    id: "full-uk-pallet",
    name: "Standard UK Full Pallet",
    dimensions: "1200 × 1000 mm · Standard",
    badge: "UK Standard",
    summary:
      "Full UK-footprint pallet base used across manufacturing, warehouse racking, and commercial distribution.",
    bestFor: "Bulk warehouse stock, hardware & industrial freight",
  },
  {
    id: "euro-pallet",
    name: "Euro Pallet",
    dimensions: "1200 × 800 mm · Metric",
    badge: "Euro Footprint",
    summary:
      "Narrower metric pallet widely used by UK importers, electronics suppliers, and FMCG distribution hubs.",
    bestFor: "Imported goods, retail hubs & multi-drop bays",
  },
]

export interface OperationalAdvantage {
  title: string
  description: string
}

export const operationalAdvantages: OperationalAdvantage[] = [
  {
    title: "Central Midlands Positioning",
    description:
      "Dispatched from Wolverhampton (WV10) with rapid access to Birmingham and major UK motorway links.",
  },
  {
    title: "Single-Load to Full-Load Flexibility",
    description:
      "Book a single pallet, an urgent express van, or a dedicated commercial vehicle without rigid tiers.",
  },
  {
    title: "Tail-Lift & Dock-Level Options",
    description:
      "Vehicles matched to your exact loading and unloading site access so deliveries go smoothly.",
  },
  {
    title: "Clear Upfront Quotations",
    description:
      "Every consignment is priced transparently by route, vehicle class, and load dimensions before dispatch.",
  },
  {
    title: "Protected Commercial Transit",
    description:
      "Enclosed box and weather-sealed curtainsider cargo spaces built to safeguard packaged B2B stock.",
  },
  {
    title: "Verified UK Corporate Entity",
    description:
      "Incorporated in England & Wales (Co. No. 14715550) operating strictly under road freight SIC 49410.",
  },
]

