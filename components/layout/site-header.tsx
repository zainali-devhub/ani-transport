"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ArrowUpRightIcon,
  Building2Icon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  PhoneIcon,
} from "lucide-react"

import { BrandLogo } from "@/components/layout/brand-logo"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import type { CmsPageConfig, CmsSiteSettings } from "@/lib/cms/types"
import { cn } from "@/lib/utils"

interface SiteHeaderProps {
  settings: CmsSiteSettings
  pages: CmsPageConfig[]
}

export function SiteHeader({ settings, pages }: SiteHeaderProps) {
  const pathname = usePathname()

  if (pathname.startsWith("/admin")) {
    return null
  }

  const visiblePages = pages.filter((p) => p.visible)
  const ctaHref = settings.branding.headerCtaHref || "/quote"
  const ctaVisible =
    Boolean(settings.branding.headerCtaLabel?.trim()) &&
    (ctaHref === "/" ||
      visiblePages.some((p) => p.slug === ctaHref) ||
      !ctaHref.startsWith("/"))
  const hasPhone = Boolean(settings.contact.phone?.trim())

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-md">
      <div className="hidden border-b border-white/10 bg-navy-deep text-navy-deep-foreground lg:block">
        <div className="site-container flex items-center justify-between py-2 text-xs">
          <div className="flex items-center gap-6 text-navy-deep-foreground/80">
            <span className="inline-flex items-center gap-2">
              <MapPinIcon className="size-3.5 text-signal" />
              <span>
                West Midlands Hub: {settings.address.city},{" "}
                <span className="font-mono">{settings.address.postcode}</span>
              </span>
            </span>
            <span className="inline-flex items-center gap-2">
              <ClockIcon className="size-3.5 text-signal" />
              <span>{settings.contact.hours}</span>
            </span>
            {settings.contact.email && (
              <a
                href={`mailto:${settings.contact.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-signal"
              >
                <MailIcon className="size-3.5 text-signal" />
                <span>{settings.contact.email}</span>
              </a>
            )}
          </div>

          <div className="flex items-center gap-5">
            {hasPhone ? (
              <a
                href={`tel:${settings.contact.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center gap-2 font-mono text-xs font-medium text-navy-deep-foreground transition-colors hover:text-signal"
              >
                <PhoneIcon className="size-3.5 text-signal" />
                <span>{settings.contact.phone}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 font-mono text-xs text-navy-deep-foreground/80">
                <Building2Icon className="size-3.5 text-signal" />
                <span>
                  Co. No. {settings.companyNumber} · SIC {settings.sicCode}
                </span>
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="site-container flex h-20 items-center justify-between gap-6">
        <BrandLogo
          name={settings.name}
          logoLightUrl={settings.branding.logoLightUrl}
          logoDarkUrl={settings.branding.logoDarkUrl}
        />

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {visiblePages
            .filter((item) => item.slug !== ctaHref)
            .map((item) => {
              const isActive =
                item.slug === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.slug)

              return (
                <Link
                  key={item.slug}
                  href={item.slug}
                  className={cn(
                    "relative rounded-lg px-2.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors xl:px-3.5 xl:text-sm",
                    isActive
                      ? "bg-secondary font-semibold text-foreground"
                      : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                  )}
                >
                  {item.navLabel}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-4 bottom-1 h-0.5 rounded-full bg-signal"
                    />
                  )}
                </Link>
              )
            })}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          {ctaVisible && (
            <Button
              variant="signal"
              size="default"
              className="hidden sm:inline-flex"
              render={<Link href={ctaHref} />}
              nativeButton={false}
            >
              {settings.branding.headerCtaLabel}
              <ArrowUpRightIcon data-icon="inline-end" />
            </Button>
          )}

          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Open navigation menu"
                />
              }
            >
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="right" className="w-80 sm:w-96">
              <SheetHeader className="text-left">
                <SheetTitle>{settings.name}</SheetTitle>
                <SheetDescription>
                  {settings.tagline} ({settings.address.postcode})
                </SheetDescription>
              </SheetHeader>
              <Separator />
              <nav
                aria-label="Mobile Navigation"
                className="flex flex-col gap-1.5 px-4 py-4"
              >
                {visiblePages.map((item) => {
                  const isActive =
                    item.slug === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.slug)

                  return (
                    <SheetClose
                      key={item.slug}
                      render={
                        <Link
                          href={item.slug}
                          className={cn(
                            "flex items-center justify-between rounded-lg px-3.5 py-3 text-base font-medium transition-colors",
                            isActive
                              ? "bg-primary text-primary-foreground"
                              : "text-foreground hover:bg-muted"
                          )}
                        />
                      }
                    >
                      <span>{item.navLabel}</span>
                      <ArrowUpRightIcon className="size-4 opacity-70" />
                    </SheetClose>
                  )
                })}
              </nav>
              <Separator />
              <div className="mt-auto flex flex-col gap-3 p-4">
                <div className="rounded-lg bg-muted p-3.5 text-xs text-muted-foreground">
                  <p className="font-mono font-semibold text-foreground">
                    Registered UK Office
                  </p>
                  <p className="mt-1">{settings.address.full}</p>
                  <p className="mt-1 font-mono">
                    Co. {settings.companyNumber} · SIC {settings.sicCode}
                  </p>
                  {settings.contact.email && (
                    <p className="mt-1">{settings.contact.email}</p>
                  )}
                  {settings.contact.phone && (
                    <p className="mt-0.5">{settings.contact.phone}</p>
                  )}
                </div>
                {ctaVisible && (
                  <SheetClose
                    render={
                      <Button
                        variant="signal"
                        size="lg"
                        className="w-full"
                        render={<Link href={ctaHref} />}
                        nativeButton={false}
                      />
                    }
                  >
                    {settings.branding.headerCtaLabel}
                  </SheetClose>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
