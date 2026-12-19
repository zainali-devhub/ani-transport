import Image from "next/image"
import Link from "next/link"
import { ChevronRightIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"

interface PageHeroProps {
  breadcrumbLabel: string
  eyebrow: string
  title: string
  description: string
  metaTag?: string
  backgroundImage?: string
  backgroundAlt?: string
}

export function PageHero({
  breadcrumbLabel,
  eyebrow,
  title,
  description,
  metaTag,
  backgroundImage = "/images/hero-freight.jpg",
  backgroundAlt = "Commercial UK road freight transport",
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-navy-deep text-navy-deep-foreground">
      {/* Contextual Freight Photography Layer */}
      <Image
        src={backgroundImage}
        alt={backgroundAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-50"
      />

      {/* Refined Layered Scrim for Crisp Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy-deep/80 to-navy-deep/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-transparent to-navy-deep/35"
      />

      <div className="site-container relative z-10 flex flex-col gap-5 py-14 md:py-18 lg:py-22">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-mono text-xs text-white/75"
        >
          <Link href="/" className="transition-colors hover:text-signal">
            Home
          </Link>
          <ChevronRightIcon className="size-3.5" />
          <span className="text-white">{breadcrumbLabel}</span>
        </nav>

        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="signal">{eyebrow}</Badge>
          {metaTag && (
            <Badge
              variant="outline"
              className="border-white/30 bg-navy-deep/55 font-mono text-white backdrop-blur-xs"
            >
              {metaTag}
            </Badge>
          )}
        </div>

        <h1 className="type-h1 max-w-4xl text-balance text-white drop-shadow-xs">
          {title}
        </h1>

        <p className="type-lead max-w-3xl text-white/85">{description}</p>
      </div>
    </section>
  )
}
