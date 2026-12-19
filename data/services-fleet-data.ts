export interface DetailedService {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  description: string
  image: string
  imageAlt: string
  idealFor: string[]
  operationalNotes: string[]
  tags: string[]
}

export interface BookingComparisonRow {
  feature: string
  palletPartLoad: string
  dedicatedDirect: string
  contractHaulage: string
}

export interface VehicleClass {
  id: string
  category: "vans" | "rigid" | "artic"
  name: string
  badge: string
  image: string
  imageAlt: string
  summary: string
  loadProfile: string
  accessType: string
  bestSuitedFor: string[]
}

export interface UkRegionCoverage {
  region: string
  corridors: string
  highlights: string
  hubExamples: string
}

export const detailedServices: DetailedService[] = [
  {
    id: "pallet-distribution",
    eyebrow: "01 · Palletised Freight",
    title: "Palletised Distribution & Trade Haulage",
    subtitle: "Structured movement for single pallets, multi-pallet batches, and wrapped wholesale stock.",
    description:
      "Designed for B2B suppliers, warehouses, and wholesalers shipping standard UK, Euro, or custom-footprint pallets. We coordinate clean loading, secure restraint, and punctual arrival at commercial receiving bays.",
    image: "/images/service-pallet.jpg",
    imageAlt: "Shrink-wrapped wooden pallets loaded into a clean commercial lorry",
    idealFor: [
      "Wholesale stock transfers & cash-and-carry replenishment",
      "Wrapped cartons, boxed hardware & packaged trade goods",
      "Warehouse-to-warehouse & commercial bay deliveries",
    ],
    operationalNotes: [
      "Tail-lift or dock-level loading confirmed at quote stage",
      "Weather-protected enclosed & curtainsider transport",
      "Clear collection and delivery booking references",
    ],
    tags: ["Single & Multi-Pallet", "UK & Euro Pallets", "B2B Bay Delivery"],
  },
  {
    id: "dedicated-haulage",
    eyebrow: "02 · Direct Point-to-Point",
    title: "Dedicated Commercial Haulage (FTL & Part Load)",
    subtitle: "Exclusive road transport straight from collection bay to final destination.",
    description:
      "When cargo cannot risk unnecessary hub handling or cross-dock delays, our dedicated point-to-point haulage assigns a vehicle directly to your consignment from departure through delivery.",
    image: "/images/service-dedicated.jpg",
    imageAlt: "Clean white and navy commercial rigid curtainsider lorry in UK depot",
    idealFor: [
      "High-value, fragile, or non-stackable commercial freight",
      "Full-load manufacturer and industrial shipments",
      "Direct deliveries with strict site arrival windows",
    ],
    operationalNotes: [
      "Zero intermediate trans-shipment or mixed hub sorting",
      "Load restraint & strapping aligned to consignment shape",
      "Direct communication with our Wolverhampton operations desk",
    ],
    tags: ["Direct Transit", "Zero Cross-Docking", "Flexible Payloads"],
  },
  {
    id: "same-day-express",
    eyebrow: "03 · Urgent Dispatch",
    title: "Time-Critical & Express Commercial Vans",
    subtitle: "Rapid point-to-point van transport for urgent trade orders and priority freight.",
    description:
      "For urgent parts, retail restocks, and time-critical commercial consignments that cannot wait for standard trunk cycles, our express van service provides direct motorway transit.",
    image: "/images/service-sameday.jpg",
    imageAlt: "Commercial Luton box van with tail-lift ready at loading bay",
    idealFor: [
      "Urgent B2B restocks and short-notice trade dispatches",
      "Boxed equipment, spare parts & sensitive commercial parcels",
      "Urban & commercial park deliveries requiring compact access",
    ],
    operationalNotes: [
      "Direct vehicle dispatch straight to the delivery postcode",
      "Tail-lift option available where forklift access is limited",
      "Fast quote turnaround on urgent route requests",
    ],
    tags: ["Urgent B2B", "Direct Van", "Compact Site Access"],
  },
  {
    id: "contract-haulage",
    eyebrow: "04 · Recurring Supply",
    title: "Scheduled B2B Contract Haulage",
    subtitle: "Dependable recurring road transport aligned to your weekly commercial lanes.",
    description:
      "We partner with Midlands and UK businesses that require reliable repeat transport between depots, suppliers, and trade customers — built around consistent schedules and transparent pricing.",
    image: "/images/contract-haulage.jpg",
    imageAlt: "Articulated curtainsider semi-truck parked at a modern UK warehouse dock",
    idealFor: [
      "Weekly or multi-weekly wholesaler & distributor lanes",
      "Factory-to-warehouse finished goods trunking",
      "Overflow capacity during seasonal peak trading",
    ],
    operationalNotes: [
      "Tailored rate agreements matched to lane frequency",
      "Dedicated account coordination from Wolverhampton",
      "Scalable capacity across vans, rigids, and curtainsiders",
    ],
    tags: ["Recurring Lanes", "Midlands & UK", "Account Support"],
  },
]

export const bookingComparisonRows: BookingComparisonRow[] = [
  {
    feature: "Vehicle Allocation",
    palletPartLoad: "Matched to pallet count or part-load space",
    dedicatedDirect: "Exclusive vehicle dedicated to your load",
    contractHaulage: "Scheduled capacity reserved for recurring lanes",
  },
  {
    feature: "Routing Pattern",
    palletPartLoad: "Consolidated or scheduled multi-stop route",
    dedicatedDirect: "Direct point-to-point with zero transfers",
    contractHaulage: "Repeatable fixed-corridor UK trunking",
  },
  {
    feature: "Best Consignment Fit",
    palletPartLoad: "Routine B2B pallets & wholesale stock",
    contractHaulage: "Regular weekly supplier or depot shuttles",
    dedicatedDirect: "Urgent, fragile, or full-capacity loads",
  },
  {
    feature: "Quotation Basis",
    palletPartLoad: "Quoted by pallet count, weight & postcodes",
    dedicatedDirect: "Quoted by vehicle class & direct mileage",
    contractHaulage: "Agreed lane rates based on schedule volume",
  },
]

export const standardVehicleClasses: VehicleClass[] = [
  {
    id: "van-3.5t",
    category: "vans",
    name: "Express Commercial & Luton Vans",
    badge: "Express / Urban Access",
    image: "/images/service-sameday.jpg",
    imageAlt: "Commercial Luton box van outside UK warehouse",
    summary:
      "Agile commercial vehicles suited to urgent same-day runs, boxed trade consignments, and city-centre or tight commercial access.",
    loadProfile: "Boxed cargo & light palletised loads",
    accessType: "Rear doors / Tail-lift options",
    bestSuitedFor: [
      "Urgent same-day point-to-point deliveries",
      "Retail premises without raised loading docks",
      "High-priority parts and boxed wholesale orders",
    ],
  },
  {
    id: "rigid-box",
    category: "rigid",
    name: "Box & Tail-Lift Rigid Trucks",
    badge: "Multi-Drop & Curbside",
    image: "/images/service-pallet.jpg",
    imageAlt: "Pallets being loaded into commercial rigid freight vehicle",
    summary:
      "Hard-sided rigid freight transport offering strong weather protection and tail-lift unloading where warehouse docks are unavailable.",
    loadProfile: "Medium pallet batches & commercial stock",
    accessType: "Rear shutter / Tail-lift & pump truck",
    bestSuitedFor: [
      "Deliveries to retail stores & trade counters",
      "Multi-drop wholesale and foodservice stock",
      "Palletised goods needing enclosed security",
    ],
  },
  {
    id: "rigid-curtain",
    category: "rigid",
    name: "Curtainsider Rigid Haulage",
    badge: "Side & Rear Loading",
    image: "/images/service-dedicated.jpg",
    imageAlt: "White and navy rigid curtainsider truck in UK depot",
    summary:
      "Versatile side-loading curtainsider vehicles enabling fast forklift loading from yard or warehouse bays across regional UK lanes.",
    loadProfile: "Standard & oversized palletised freight",
    accessType: "Full side-curtain & rear barn doors",
    bestSuitedFor: [
      "Forklift-loaded warehouse and factory bays",
      "Building, hardware & packaged trade pallets",
      "Regional Midlands and national B2B deliveries",
    ],
  },
  {
    id: "artic-curtain",
    category: "artic",
    name: "Articulated Curtainsider Trailers",
    badge: "High-Volume Trunking",
    image: "/images/hero-freight.jpg",
    imageAlt: "Articulated UK curtainsider HGV driving on British motorway",
    summary:
      "High-capacity articulated road freight solutions built for full truckloads, national trunking, and major distribution centre movements.",
    loadProfile: "Full truckload (FTL) pallet volumes",
    accessType: "Dock-level rear & full side-curtain access",
    bestSuitedFor: [
      "Full-load manufacturer and RDC trunking",
      "High-volume wholesale & distribution contracts",
      "Long-distance UK mainland motorway corridors",
    ],
  },
]

export const ukRegionalCoverage: UkRegionCoverage[] = [
  {
    region: "West Midlands (Home Hub)",
    corridors: "M6 · M5 · M54 · M42",
    highlights:
      "Core operations from Wolverhampton (WV10) and Birmingham serving Black Country industrial parks, Solihull, Coventry, and Walsall.",
    hubExamples: "Wolverhampton · Birmingham · Coventry · Cannock · Dudley",
  },
  {
    region: "Midlands & East Anglia",
    corridors: "M1 · M69 · A14 · A46",
    highlights:
      "Direct central UK distribution linking Midlands Golden Triangle warehouses with East Midlands and Eastern commercial hubs.",
    hubExamples: "Leicester · Derby · Nottingham · Northampton · Peterborough",
  },
  {
    region: "North West & Yorkshire",
    corridors: "M6 · M62 · M1 · A1(M)",
    highlights:
      "Frequent northbound haulage supporting manufacturing, retail distribution, and northern logistics centres.",
    hubExamples: "Manchester · Liverpool · Leeds · Sheffield · Preston",
  },
  {
    region: "London, South & Wales",
    corridors: "M40 · M25 · M4 · M5",
    highlights:
      "Scheduled and dedicated road freight connecting Midlands suppliers to Greater London, Thames Valley, South West, and South Wales.",
    hubExamples: "London · Milton Keynes · Bristol · Cardiff · Southampton",
  },
]
