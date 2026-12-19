import {
  Building2Icon,
  ClockIcon,
  FileTextIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { quoteNextSteps } from "@/data/about-quote-data"
import { siteConfig } from "@/lib/site-config"
import type { CmsSiteSettings } from "@/lib/cms/types"

export function DispatchDeskCard({ settings }: { settings?: CmsSiteSettings }) {
  const activeSettings = settings ?? siteConfig
  const hasPhone = Boolean(activeSettings.contact.phone)
  const hasEmail = Boolean(activeSettings.contact.email)

  return (
    <div className="flex flex-col gap-6 lg:sticky lg:top-28">
      {/* Verified Company & Hub Card */}
      <Card className="border-white/10 bg-navy-deep text-navy-deep-foreground shadow-lg">
        <CardHeader className="border-b border-white/10 pb-5">
          <Badge variant="signal" className="w-fit">
            Verified UK Operator
          </Badge>
          <CardTitle className="pt-2 text-xl text-white">
            {activeSettings.name}
          </CardTitle>
          <CardDescription className="text-navy-deep-foreground/75">
            Commercial road haulage operating from our Wolverhampton registered
            hub across the United Kingdom.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4 pt-5 text-sm">
          {hasPhone && (
            <a
              href={`tel:${activeSettings.contact.phone.replace(/[^+\d]/g, "")}`}
              className="flex items-start gap-3 rounded-lg bg-white/5 p-3 transition-colors hover:bg-white/10"
            >
              <PhoneIcon className="mt-0.5 size-4 shrink-0 text-signal" />
              <div>
                <p className="font-mono text-[11px] text-navy-deep-foreground/65 uppercase">
                  Telephone
                </p>
                <p className="font-mono text-sm font-semibold text-white">
                  {activeSettings.contact.phone}
                </p>
              </div>
            </a>
          )}

          {hasEmail && (
            <a
              href={`mailto:${activeSettings.contact.email}`}
              className="flex items-start gap-3 rounded-lg bg-white/5 p-3 transition-colors hover:bg-white/10"
            >
              <MailIcon className="mt-0.5 size-4 shrink-0 text-signal" />
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-navy-deep-foreground/65 uppercase">
                  Dispatch Email
                </p>
                <p className="truncate text-sm font-medium text-white">
                  {activeSettings.contact.email}
                </p>
              </div>
            </a>
          )}

          <div className="flex items-start gap-3 rounded-lg bg-white/5 p-3.5">
            <MapPinIcon className="mt-0.5 size-4 shrink-0 text-signal" />
            <div>
              <p className="font-mono text-[11px] text-navy-deep-foreground/65 uppercase">
                Registered Office
              </p>
              <p className="mt-0.5 text-sm leading-relaxed text-white">
                {activeSettings.address.full}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 px-1">
            <FileTextIcon className="mt-0.5 size-4 shrink-0 text-signal" />
            <div>
              <p className="font-mono text-[11px] text-navy-deep-foreground/65 uppercase">
                Classification (SIC)
              </p>
              <p className="text-sm text-navy-deep-foreground/85">
                {activeSettings.sicCode} — {activeSettings.sicDescription}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 px-1">
            <ClockIcon className="mt-0.5 size-4 shrink-0 text-signal" />
            <div>
              <p className="font-mono text-[11px] text-navy-deep-foreground/65 uppercase">
                Operations
              </p>
              <p className="text-sm text-navy-deep-foreground/85">
                {activeSettings.contact.hours}
              </p>
            </div>
          </div>

          <Separator className="bg-white/10" />

          <div className="flex items-center justify-between text-xs text-navy-deep-foreground/75">
            <span className="inline-flex items-center gap-1.5 font-mono">
              <Building2Icon className="size-3.5 text-signal" />
              Co. No. {activeSettings.companyNumber}
            </span>
            <span className="font-mono">England & Wales</span>
          </div>
        </CardContent>
      </Card>

      {/* What Happens Next Card */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">What Happens Next</CardTitle>
          <CardDescription>
            How our quote-led freight booking works from enquiry to delivery.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {quoteNextSteps.map((item) => (
            <div key={item.step} className="flex items-start gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-secondary font-mono text-xs font-bold text-primary">
                {item.step}
              </span>
              <div className="flex flex-col gap-0.5">
                <p className="text-sm font-semibold text-foreground">
                  {item.title}
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
