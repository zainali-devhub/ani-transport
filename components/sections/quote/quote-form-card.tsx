"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import {
  CheckCircle2Icon,
  CheckIcon,
  CopyIcon,
  MailIcon,
  PrinterIcon,
  RotateCcwIcon,
  SendIcon,
} from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import {
  quoteAccessItems,
  quoteServiceItems,
  quoteVehicleItems,
} from "@/data/about-quote-data"
import { siteConfig } from "@/lib/site-config"
import type { CmsSiteSettings } from "@/lib/cms/types"

interface FormState {
  fromPostcode: string
  toPostcode: string
  collectionDate: string
  serviceType: string | null
  vehicleClass: string
  accessType: string | null
  loadSummary: string
  tailLiftRequired: boolean
  notes: string
  companyName: string
  contactName: string
  email: string
  phone: string
}

type FormErrors = Partial<
  Record<
    "fromPostcode" | "toPostcode" | "companyName" | "contactName" | "email",
    string
  >
>

function findLabel(
  items: { label: string; value: string | null }[],
  value: string | null
) {
  return items.find((i) => i.value === value)?.label ?? "Not specified"
}

function createFreightRefCode(): string {
  return `ANI-${Math.floor(1000 + Math.random() * 9000)}`
}

export function QuoteFormCard({ settings }: { settings?: CmsSiteSettings }) {
  const activeSettings = settings ?? siteConfig
  const searchParams = useSearchParams()

  const initialFrom = searchParams.get("from")?.toUpperCase() ?? ""
  const initialTo = searchParams.get("to")?.toUpperCase() ?? ""
  const initialServiceParam = searchParams.get("service")
  const initialVehicleParam = searchParams.get("vehicle")
  const initialLoadParam = searchParams.get("load") ?? ""
  const initialNotesParam = searchParams.get("notes") ?? ""

  const validService = quoteServiceItems.some(
    (s) => s.value === initialServiceParam
  )
    ? initialServiceParam
    : null

  const validVehicle =
    quoteVehicleItems.some((v) => v.value === initialVehicleParam) &&
    initialVehicleParam
      ? initialVehicleParam
      : "recommend"

  const [form, setForm] = React.useState<FormState>({
    fromPostcode: initialFrom,
    toPostcode: initialTo,
    collectionDate: "",
    serviceType: validService,
    vehicleClass: validVehicle,
    accessType: null,
    loadSummary: initialLoadParam,
    tailLiftRequired: false,
    notes: initialNotesParam,
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
  })

  const [errors, setErrors] = React.useState<FormErrors>({})
  const [submitting, setSubmitting] = React.useState(false)
  const [submitMeta, setSubmitMeta] = React.useState<{
    savedToDb: boolean
    emailSent: boolean
  } | null>(null)
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null)
  const [copied, setCopied] = React.useState(false)

  const hasPrefill = Boolean(
    initialFrom ||
      initialTo ||
      validService ||
      initialVehicleParam ||
      initialLoadParam ||
      initialNotesParam
  )

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
  }

  function validateForm(): FormErrors {
    const next: FormErrors = {}
    if (!form.fromPostcode.trim()) {
      next.fromPostcode = "Please enter a collection postcode or town."
    }
    if (!form.toPostcode.trim()) {
      next.toPostcode = "Please enter a delivery postcode or town."
    }
    if (!form.companyName.trim()) {
      next.companyName = "Please enter your company or trading name."
    }
    if (!form.contactName.trim()) {
      next.contactName = "Please enter a contact name."
    }
    if (!form.email.trim() || !form.email.includes("@")) {
      next.email = "Please enter a valid business email address."
    }
    return next
  }

  function buildSummaryText(refCode: string) {
    return [
      `Freight Quote Reference: ${refCode}`,
      `Company: ${form.companyName} (${form.contactName})`,
      `Email: ${form.email}${form.phone ? ` | Phone: ${form.phone}` : ""}`,
      `Route: ${form.fromPostcode.toUpperCase()} -> ${form.toPostcode.toUpperCase()}`,
      `Collection Date: ${form.collectionDate || "Flexible / Confirm on call"}`,
      `Service Type: ${findLabel(quoteServiceItems, form.serviceType)}`,
      `Vehicle Preference: ${findLabel(quoteVehicleItems, form.vehicleClass)}`,
      `Site Access: ${findLabel(quoteAccessItems, form.accessType)}`,
      `Tail-Lift Required: ${form.tailLiftRequired ? "Yes" : "No / Not specified"}`,
      `Load Details: ${form.loadSummary || "Not specified"}`,
      `Additional Notes: ${form.notes || "None"}`,
    ].join("\n")
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateForm()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    const refCode = createFreightRefCode()
    const summaryText = buildSummaryText(refCode)

    setSubmitting(true)
    try {
      const res = await fetch("/api/cms/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceCode: refCode,
          source: "freight-quote-form",
          customerName: form.contactName,
          companyName: form.companyName,
          email: form.email,
          phone: form.phone,
          subject: `Route ${form.fromPostcode.toUpperCase()} -> ${form.toPostcode.toUpperCase()}`,
          summaryText,
          payload: {
            fromPostcode: form.fromPostcode.toUpperCase(),
            toPostcode: form.toPostcode.toUpperCase(),
            collectionDate: form.collectionDate,
            serviceType: form.serviceType,
            vehicleClass: form.vehicleClass,
          },
        }),
      })
      if (res.ok) {
        const data = (await res.json()) as {
          savedToDb?: boolean
          emailSent?: boolean
        }
        setSubmitMeta({
          savedToDb: Boolean(data.savedToDb),
          emailSent: Boolean(data.emailSent),
        })
      } else {
        setSubmitMeta(null)
      }
    } catch {
      setSubmitMeta(null)
    } finally {
      setSubmitting(false)
      setSubmittedRef(refCode)
    }
  }

  async function handleCopySummary() {
    if (!submittedRef) return
    try {
      await navigator.clipboard.writeText(buildSummaryText(submittedRef))
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  function handleReset() {
    setSubmittedRef(null)
    setCopied(false)
    setErrors({})
  }

  if (submittedRef) {
    const hasEmail = Boolean(activeSettings.contact.email)
    const mailtoSubject = encodeURIComponent(
      `Freight Quote Request ${submittedRef}: ${form.fromPostcode.toUpperCase()} to ${form.toPostcode.toUpperCase()}`
    )
    const mailtoBody = encodeURIComponent(buildSummaryText(submittedRef))

    return (
      <Card className="border-primary/25 shadow-md">
        <CardHeader className="border-b pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="signal">Quote Request Prepared</Badge>
            <span className="font-mono text-xs font-semibold text-primary">
              Ref: {submittedRef}
            </span>
          </div>
          <CardTitle className="pt-2 text-2xl">
            Freight Specification Ready
          </CardTitle>
          <CardDescription>
            Your route specification is formatted below. Copy or print your
            freight brief for dispatch coordination.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-6 pt-6">
          <Alert>
            <CheckCircle2Icon className="text-signal" />
            <AlertTitle>
              Route: {form.fromPostcode.toUpperCase()} →{" "}
              {form.toPostcode.toUpperCase()}
            </AlertTitle>
            <AlertDescription>
              Prepared for <strong>{form.companyName}</strong> (
              {form.contactName}) · {activeSettings.name} ({activeSettings.address.city},{" "}
              <span className="font-mono">{activeSettings.address.postcode}</span>).
              {submitMeta?.emailSent
                ? " Freight brief logged and forwarded to our dispatch desk."
                : submitMeta?.savedToDb
                  ? " Saved securely to our dispatch quotation desk."
                  : ""}
            </AlertDescription>
          </Alert>

          <div className="rounded-xl border bg-muted/50 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground">
            {buildSummaryText(submittedRef)}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {hasEmail && (
              <Button
                variant="signal"
                size="lg"
                render={
                  <a
                    href={`mailto:${activeSettings.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                  />
                }
                nativeButton={false}
              >
                <MailIcon data-icon="inline-start" />
                Open in Email Client
              </Button>
            )}

            <Button
              type="button"
              variant={hasEmail ? "outline" : "signal"}
              size="lg"
              onClick={handleCopySummary}
            >
              {copied ? (
                <>
                  <CheckIcon data-icon="inline-start" />
                  Copied Brief
                </>
              ) : (
                <>
                  <CopyIcon data-icon="inline-start" />
                  Copy Quote Brief
                </>
              )}
            </Button>

            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => window.print()}
            >
              <PrinterIcon data-icon="inline-start" />
              Print Brief
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="lg"
              onClick={handleReset}
            >
              <RotateCcwIcon data-icon="inline-start" />
              Edit Details
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="shadow-sm">
      <CardHeader className="border-b pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="secondary" className="font-mono text-xs">
            FREIGHT QUOTATION FORM
          </Badge>
          {hasPrefill && (
            <Badge variant="signal">Route Pre-Filled</Badge>
          )}
        </div>
        <CardTitle className="pt-1 text-2xl">
          Tell Us About Your Route & Consignment
        </CardTitle>
        <CardDescription>
          Provide your collection/delivery postcodes and load specification so{" "}
          {activeSettings.name} can prepare an accurate quotation.
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="flex flex-col gap-8" noValidate>
          {/* Section 1: Route & Schedule */}
          <FieldSet>
            <FieldLegend>1. Route & Collection Timing</FieldLegend>
            <FieldGroup>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field data-invalid={!!errors.fromPostcode || undefined}>
                  <FieldLabel htmlFor="quote-from">
                    Collection Postcode *
                  </FieldLabel>
                  <Input
                    id="quote-from"
                    placeholder="e.g. WV10 0LG"
                    value={form.fromPostcode}
                    aria-invalid={!!errors.fromPostcode || undefined}
                    onChange={(e) =>
                      updateField("fromPostcode", e.target.value)
                    }
                  />
                  {errors.fromPostcode && (
                    <FieldError>{errors.fromPostcode}</FieldError>
                  )}
                </Field>

                <Field data-invalid={!!errors.toPostcode || undefined}>
                  <FieldLabel htmlFor="quote-to">
                    Delivery Postcode *
                  </FieldLabel>
                  <Input
                    id="quote-to"
                    placeholder="e.g. B1 1AA"
                    value={form.toPostcode}
                    aria-invalid={!!errors.toPostcode || undefined}
                    onChange={(e) => updateField("toPostcode", e.target.value)}
                  />
                  {errors.toPostcode && (
                    <FieldError>{errors.toPostcode}</FieldError>
                  )}
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="quote-service">Service Type</FieldLabel>
                  <Select
                    items={quoteServiceItems}
                    value={form.serviceType}
                    onValueChange={(val) => updateField("serviceType", val)}
                  >
                    <SelectTrigger id="quote-service" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent alignItemWithTrigger={false}>
                      <SelectGroup>
                        {quoteServiceItems.map((item) => (
                          <SelectItem
                            key={item.value ?? "placeholder"}
                            value={item.value}
                          >
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <FieldLabel htmlFor="quote-date">
                    Preferred Collection Date
                  </FieldLabel>
                  <Input
                    id="quote-date"
                    type="date"
                    value={form.collectionDate}
                    onChange={(e) =>
                      updateField("collectionDate", e.target.value)
                    }
                  />
                </Field>
              </div>
            </FieldGroup>
          </FieldSet>

          <Separator />

          {/* Section 2: Load & Site Access */}
          <FieldSet>
            <FieldLegend>2. Consignment & Site Access</FieldLegend>
            <FieldGroup>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="quote-vehicle">
                    Preferred Vehicle Class
                  </FieldLabel>
                  <Select
                    items={quoteVehicleItems}
                    value={form.vehicleClass}
                    onValueChange={(val) =>
                      updateField("vehicleClass", val ?? "recommend")
                    }
                  >
                    <SelectTrigger id="quote-vehicle" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent alignItemWithTrigger={false}>
                      <SelectGroup>
                        {quoteVehicleItems.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <FieldLabel htmlFor="quote-access">
                    Loading / Unloading Access
                  </FieldLabel>
                  <Select
                    items={quoteAccessItems}
                    value={form.accessType}
                    onValueChange={(val) => updateField("accessType", val)}
                  >
                    <SelectTrigger id="quote-access" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent alignItemWithTrigger={false}>
                      <SelectGroup>
                        {quoteAccessItems.map((item) => (
                          <SelectItem
                            key={item.value ?? "placeholder"}
                            value={item.value}
                          >
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
              </div>

              <Field>
                <FieldLabel htmlFor="quote-load-summary">
                  Pallet Count, Dimensions & Approximate Weight
                </FieldLabel>
                <Input
                  id="quote-load-summary"
                  placeholder="e.g. 6 standard UK pallets, approx 3,200 kg total, stackable"
                  value={form.loadSummary}
                  onChange={(e) => updateField("loadSummary", e.target.value)}
                />
                <FieldDescription>
                  Include pallet dimensions or height if oversized.
                </FieldDescription>
              </Field>

              <Field orientation="horizontal">
                <Checkbox
                  id="quote-tail-lift"
                  checked={form.tailLiftRequired}
                  onCheckedChange={(checked) =>
                    updateField("tailLiftRequired", Boolean(checked))
                  }
                />
                <FieldLabel htmlFor="quote-tail-lift" className="font-normal">
                  Tail-lift unloading required at collection or delivery point
                </FieldLabel>
              </Field>

              <Field>
                <FieldLabel htmlFor="quote-notes">
                  Additional Delivery Instructions
                </FieldLabel>
                <Textarea
                  id="quote-notes"
                  placeholder="Booking reference windows, height restrictions, or recurring weekly lane notes..."
                  value={form.notes}
                  onChange={(e) => updateField("notes", e.target.value)}
                />
              </Field>
            </FieldGroup>
          </FieldSet>

          <Separator />

          {/* Section 3: Business Contact */}
          <FieldSet>
            <FieldLegend>3. Business Contact Details</FieldLegend>
            <FieldGroup>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field data-invalid={!!errors.companyName || undefined}>
                  <FieldLabel htmlFor="quote-company">
                    Company / Trading Name *
                  </FieldLabel>
                  <Input
                    id="quote-company"
                    placeholder="e.g. Midlands Supplies Ltd"
                    value={form.companyName}
                    aria-invalid={!!errors.companyName || undefined}
                    onChange={(e) => updateField("companyName", e.target.value)}
                  />
                  {errors.companyName && (
                    <FieldError>{errors.companyName}</FieldError>
                  )}
                </Field>

                <Field data-invalid={!!errors.contactName || undefined}>
                  <FieldLabel htmlFor="quote-contact">
                    Contact Name *
                  </FieldLabel>
                  <Input
                    id="quote-contact"
                    placeholder="Full name"
                    value={form.contactName}
                    aria-invalid={!!errors.contactName || undefined}
                    onChange={(e) => updateField("contactName", e.target.value)}
                  />
                  {errors.contactName && (
                    <FieldError>{errors.contactName}</FieldError>
                  )}
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field data-invalid={!!errors.email || undefined}>
                  <FieldLabel htmlFor="quote-email">
                    Business Email *
                  </FieldLabel>
                  <Input
                    id="quote-email"
                    type="email"
                    placeholder="dispatch@yourcompany.co.uk"
                    value={form.email}
                    aria-invalid={!!errors.email || undefined}
                    onChange={(e) => updateField("email", e.target.value)}
                  />
                  {errors.email && <FieldError>{errors.email}</FieldError>}
                </Field>

                <Field>
                  <FieldLabel htmlFor="quote-phone">
                    Telephone Number
                  </FieldLabel>
                  <Input
                    id="quote-phone"
                    type="tel"
                    placeholder="+44 ..."
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                  />
                </Field>
              </div>
            </FieldGroup>
          </FieldSet>

          <Button
            type="submit"
            variant="signal"
            size="xl"
            disabled={submitting}
            className="w-full sm:w-fit"
          >
            {submitting
              ? "Submitting Quote Brief..."
              : "Prepare Freight Quote Summary"}
            <SendIcon data-icon="inline-end" />
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
