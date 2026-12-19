export type FreightPackageCategory =
  | "all"
  | "pallet-freight"
  | "express-van"
  | "hgv-contract"
  | "load-supplies"

export type FreightBookingStatus = "Available" | "Scheduled" | "Quote Only"

export interface FreightPackageItem {
  id: string
  sku: string
  sicCode: string
  name: string
  category: Exclude<FreightPackageCategory, "all">
  categoryLabel: string
  loadSpec: string
  moqUnits: number
  capacityNote: string
  availability: FreightBookingStatus
  handlingType: string
  image: string
  imageAlt: string
  description: string
  specs: string[]
}

export const freightCategoryTabs: {
  id: FreightPackageCategory
  label: string
}[] = [
  { id: "all", label: "All Freight Packages" },
  { id: "pallet-freight", label: "Palletised Freight" },
  { id: "express-van", label: "Dedicated Vans" },
  { id: "hgv-contract", label: "HGV & Contract Moves" },
  { id: "load-supplies", label: "Pallets & Restraint Kit" },
]

export const freightPackages: FreightPackageItem[] = [
  {
    id: "ani-plt-euro",
    sku: "ANI-PLT-101",
    sicCode: "SIC 49410",
    name: "Standard Euro / UK 1200×1000mm Pallet Space",
    category: "pallet-freight",
    categoryLabel: "Palletised Freight",
    loadSpec: "Up to 1,000kg per wrapped base footprint",
    moqUnits: 1,
    capacityNote: "Single Pallet → Multi-Bay",
    availability: "Available",
    handlingType: "Tail-Lift or Forklift Offload",
    image: "/images/service-pallet.jpg",
    imageAlt: "Shrink-wrapped commercial freight pallets loaded inside a UK road transport bay",
    description:
      "Booked pallet allocation for boxed wholesale stock, ambient dry goods, and strapped commercial crates moving across England and Wales.",
    specs: [
      "Must be shrink-wrapped or banded cleanly to pallet base",
      "Quote confirms tailgate vs dock-level offloading needs",
      "Direct communication from West Midlands dispatch desk",
    ],
  },
  {
    id: "ani-plt-oversize",
    sku: "ANI-PLT-106",
    sicCode: "SIC 49410",
    name: "Double-Bay / Oversized Industrial Pallet Slot",
    category: "pallet-freight",
    categoryLabel: "Palletised Freight",
    loadSpec: "Double Base / Extended Length Crated Freight",
    moqUnits: 1,
    capacityNote: "2-Space Footprint Allocation",
    availability: "Scheduled",
    handlingType: "Forklift / Side-Curtain Access",
    image: "/images/contract-haulage.jpg",
    imageAlt: "Commercial curtainsider freight truck prepared for side-loaded cargo",
    description:
      "Dual-slot commercial haulage allocation for wide machinery crating, racked trade stock, or non-standard pallet bases.",
    specs: [
      "Side-curtain loading suitability checked prior to booking",
      "Secured using commercial ratchet straps and load bars",
      "Tailored to industrial depots & trade estate access",
    ],
  },
  {
    id: "ani-van-swb",
    sku: "ANI-VAN-201",
    sicCode: "SIC 49410",
    name: "Dedicated Urgent Point-to-Point Courier Van",
    category: "express-van",
    categoryLabel: "Dedicated Vans",
    loadSpec: "Up to 2 Standard Pallets · Direct Non-Stop Run",
    moqUnits: 1,
    capacityNote: "Exclusive Vehicle Load",
    availability: "Available",
    handlingType: "Point-to-Point Direct Dispatch",
    image: "/images/service-sameday.jpg",
    imageAlt: "Commercial express courier van deployed for urgent Midlands freight runs",
    description:
      "Exclusive-use commercial van dedicated solely to your load with zero co-loading or hub cross-docking delays.",
    specs: [
      "Direct collection from WV10 / West Midlands or quoted UK origin",
      "Clean swept load bay for sensitive or boxed consignments",
      "Quoted upfront strictly per collection & destination postcodes",
    ],
  },
  {
    id: "ani-van-luton",
    sku: "ANI-VAN-205",
    sicCode: "SIC 49410",
    name: "Luton Box Van with 500kg Column Tail-Lift",
    category: "express-van",
    categoryLabel: "Dedicated Vans",
    loadSpec: "4–6 Standard Pallets · Enclosed Weatherproof Box",
    moqUnits: 1,
    capacityNote: "High-Cube Light Commercial",
    availability: "Available",
    handlingType: "Kerbside & Tail-Lift Pump Truck",
    image: "/images/service-dedicated.jpg",
    imageAlt: "Commercial box truck backed up for palletised tailgate loading",
    description:
      "High-volume box-bodied van ideal for retail store restocks, IT workstation rollouts, and non-dock high-street premises.",
    specs: [
      "Includes manual pump truck for kerbside pallet placement",
      "Full dry weatherproof solid box walls",
      "Suitable for central urban street delivery slots",
    ],
  },
  {
    id: "ani-hgv-18t",
    sku: "ANI-HGV-301",
    sicCode: "SIC 49410",
    name: "18-Tonne Rigid Curtainsider / Box Truck Hire",
    category: "hgv-contract",
    categoryLabel: "HGV & Contract Moves",
    loadSpec: "Up to 14 UK Pallets · Approx. 9,500kg Payload",
    moqUnits: 1,
    capacityNote: "Multi-Drop or Full Truckload",
    availability: "Scheduled",
    handlingType: "Rear Tail-Lift or Side Forklift",
    image: "/images/hero-freight.jpg",
    imageAlt: "Commercial UK curtainsider heavy goods truck hauling on the motorway",
    description:
      "Medium-heavy regional workhorse supporting wholesale stock transfers, cash-and-carry drops, and constrained industrial bays.",
    specs: [
      "Balances large pallet count with commercial yard agility",
      "Full load restraint equipment carried onboard",
      "Available for single scheduled moves or recurring weekly routes",
    ],
  },
  {
    id: "ani-hgv-44t",
    sku: "ANI-HGV-309",
    sicCode: "SIC 49410",
    name: "44-Tonne Articulated Curtainsider Full Load",
    category: "hgv-contract",
    categoryLabel: "HGV & Contract Moves",
    loadSpec: "Up to 26 UK / 33 Euro Pallets · Trunking Spec",
    moqUnits: 1,
    capacityNote: "Full Articulated Trailer",
    availability: "Quote Only",
    handlingType: "Dock Leveller or Dual-Side Load",
    image: "/images/contract-haulage.jpg",
    imageAlt: "Contract articulated haulage fleet lined up at West Midlands distribution yard",
    description:
      "Dedicated trunking trailer movements between primary warehouses, wholesale depots, and regional distribution centres.",
    specs: [
      "EN 12642 XL strength curtain spec where required",
      "Scheduled bay slot planning with consignor & receiver",
      "Structured B2B contract invoicing from Wolverhampton WV10 0LG",
    ],
  },
  {
    id: "ani-sup-pallets",
    sku: "ANI-SUP-401",
    sicCode: "SIC 49410",
    name: "Grade-A Timber 1200×1000mm & Euro Pallets",
    category: "load-supplies",
    categoryLabel: "Pallets & Restraint Kit",
    loadSpec: "Standard 4-Way Fork Entry · Heavy Trade Spec",
    moqUnits: 10,
    capacityNote: "Supplied in Stacked Bundles",
    availability: "Available",
    handlingType: "Collected or Delivered with Haulage",
    image: "/images/service-pallet.jpg",
    imageAlt: "Clean industrial timber pallets stacked under boxed cargo in UK warehouse",
    description:
      "Solid four-way entry wooden pallets ready for commercial dispatch rooms, wholesale packing lines, and export-compliant wraps.",
    specs: [
      "Checked for broken deck boards or protruding nails",
      "Consistent fork entry clearance for pump trucks",
      "Available alongside scheduled pallet collections",
    ],
  },
  {
    id: "ani-sup-wrapkit",
    sku: "ANI-SUP-405",
    sicCode: "SIC 49410",
    name: "Heavy-Duty Pallet Wrap & Strapping Consumable Pack",
    category: "load-supplies",
    categoryLabel: "Pallets & Restraint Kit",
    loadSpec: "6 × Industrial Stretch Film Rolls + Corner Protectors",
    moqUnits: 2,
    capacityNote: "Dispatch Bay Essential Kit",
    availability: "Available",
    handlingType: "Dispatched Alongside Scheduled Run",
    image: "/images/service-dedicated.jpg",
    imageAlt: "Prepared freight bay with wrapped goods and strapping ready for vehicle load",
    description:
      "High-puncture-resistance pallet film and edge board bundles ensuring cartons arrive dry, stable, and road-secure.",
    specs: [
      "High cling film keeps multi-layer mixed cases rigid",
      "Protects carton edges under ratchet strap tension",
      "Quoted as an add-on to regular B2B freight accounts",
    ],
  },
]
