"use client"

import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { freightFaqs, type FreightFaq } from "@/data/about-quote-data"

interface FreightFaqsProps {
  data?: Record<string, unknown>
}

export function FreightFaqs({ data }: FreightFaqsProps) {
  const eyebrow = String(data?.eyebrow || "Frequently Asked Questions")
  const headline = String(
    data?.headline || "Common Questions About Booking & Quotations."
  )
  const description = String(
    data?.description ||
      "Clear answers on how we quote UK road haulage, handle site access, and coordinate single consignments or recurring trade lanes."
  )
  const faqs: FreightFaq[] =
    Array.isArray(data?.faqs) && data.faqs.length > 0
      ? (data.faqs as FreightFaq[])
      : freightFaqs

  return (
    <section className="section-pad border-y bg-steel-surface/70">
      <div className="site-container grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <p className="type-eyebrow text-signal">{eyebrow}</p>
          <h2 className="type-h2 text-foreground">{headline}</h2>
          <p className="type-body text-muted-foreground">{description}</p>
          <div className="pt-2">
            <Button
              variant="default"
              size="lg"
              render={<Link href="/quote" />}
              nativeButton={false}
            >
              Ask Our Dispatch Desk
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Card>
            <CardContent>
              <Accordion defaultValue={faqs[0]?.id ? [faqs[0].id] : []}>
                {faqs.map((faq) => (
                  <AccordionItem key={faq.id} value={faq.id}>
                    <AccordionTrigger className="py-4 text-base font-semibold hover:no-underline hover:text-primary">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
