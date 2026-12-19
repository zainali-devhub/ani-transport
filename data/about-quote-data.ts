export interface OperationalPrinciple {
  title: string
  description: string
}

export interface FreightFaq {
  id: string
  question: string
  answer: string
}

export const operationalPrinciples: OperationalPrinciple[] = [
  {
    title: "Direct Route Accountability",
    description:
      "Every consignment is planned with clear collection and delivery details handled directly through our West Midlands office.",
  },
  {
    title: "Right-Sized Vehicle Matching",
    description:
      "We align commercial vehicle class to your pallet count, cargo weight, and site access rather than over-specifying.",
  },
  {
    title: "Secure Load Handling",
    description:
      "Goods are transported in enclosed box or weather-sealed curtainsider compartments with disciplined load restraint.",
  },
  {
    title: "Transparent Quote-First Process",
    description:
      "Clear route-based pricing is agreed upfront before dispatch so commercial teams can budget reliably.",
  },
]

export const freightFaqs: FreightFaq[] = [
  {
    id: "faq-0",
    question: "What details do you need to provide an accurate freight quote?",
    answer:
      "To quote accurately, share your collection and delivery postcodes, approximate pallet count or dimensions, total consignment weight, preferred collection date, and whether either site requires a tail-lift or has raised dock/forklift access.",
  },
  {
    id: "faq-1",
    question: "Do you only operate in Wolverhampton and Birmingham?",
    answer:
      "Our registered hub is in Wolverhampton (WV10 0LG) serving Birmingham and the wider West Midlands, and we operate commercial road freight routes across the UK mainland depending on consignment and scheduling requirements.",
  },
  {
    id: "faq-2",
    question: "Can I book a single pallet or urgent van delivery, or only full loads?",
    answer:
      "Both. We support single and multi-pallet consignments, urgent point-to-point van runs, dedicated full-load haulage, and scheduled recurring B2B lanes.",
  },
  {
    id: "faq-3",
    question: "What if our collection or delivery site does not have a forklift?",
    answer:
      "Simply note ground-level or curbside access in your quote request and tick the tail-lift option. Our team will match a vehicle equipped with suitable unloading access for your site.",
  },
  {
    id: "faq-4",
    question: "Do you support recurring weekly or contract freight for wholesalers?",
    answer:
      "Yes. We work with UK wholesalers, manufacturers, and distributors on recurring scheduled deliveries. Select 'Scheduled Contract / Multi-Drop' on the quote page to discuss regular lane pricing.",
  },
]

export const quoteServiceItems = [
  { label: "Select service type", value: null },
  { label: "Palletised Freight & Distribution", value: "pallet-distribution" },
  { label: "Dedicated Commercial Haulage (FTL / Part Load)", value: "dedicated-haulage" },
  { label: "Urgent / Express Commercial Van", value: "same-day-express" },
  { label: "Scheduled Contract / Multi-Drop", value: "contract-haulage" },
]

export const quoteVehicleItems = [
  { label: "Recommend best vehicle for load", value: "recommend" },
  { label: "Express Commercial / Luton Van", value: "van-3.5t" },
  { label: "Box / Tail-Lift Rigid Truck", value: "rigid-box" },
  { label: "Curtainsider Rigid Truck", value: "rigid-curtain" },
  { label: "Articulated Curtainsider Trailer", value: "artic-curtain" },
]

export const quoteAccessItems = [
  { label: "Select loading / unloading access", value: null },
  { label: "Forklift / Raised Loading Dock Both Ends", value: "dock-forklift" },
  { label: "Tail-Lift Required (Ground / Curbside)", value: "tail-lift" },
  { label: "Manual / Handball Boxed Loading", value: "handball" },
  { label: "Mixed Access / Confirm on Call", value: "mixed" },
]

export const quoteNextSteps = [
  {
    step: "01",
    title: "Route & Access Review",
    detail: "We check postcodes, load dimensions, and site access requirements.",
  },
  {
    step: "02",
    title: "Clear Quotation Sent",
    detail: "You receive a straightforward route price and proposed collection window.",
  },
  {
    step: "03",
    title: "Dispatch Confirmed",
    detail: "Once approved, we schedule the vehicle and keep your team updated through delivery.",
  },
]
