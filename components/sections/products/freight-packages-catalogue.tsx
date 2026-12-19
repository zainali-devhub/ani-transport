"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import {
  ArrowRightIcon,
  CheckCircle2Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClipboardListIcon,
  EyeIcon,
  LayoutGridIcon,
  ListIcon,
  MinusIcon,
  PackageIcon,
  PlusIcon,
  RotateCcwIcon,
  SearchIcon,
  Trash2Icon,
  TruckIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  freightCategoryTabs,
  freightPackages,
  type FreightBookingStatus,
  type FreightPackageCategory,
  type FreightPackageItem,
} from "@/data/products-data"
import type { CmsProductRecord } from "@/lib/cms/types"
import { cn } from "@/lib/utils"

type StatusFilter = "all" | FreightBookingStatus
type SortOption = "featured" | "name-asc" | "moq-asc"

const PAGE_SIZE = 6

const statusSegments: { label: string; value: StatusFilter }[] = [
  { label: "All", value: "all" },
  { label: "Available", value: "Available" },
  { label: "Scheduled", value: "Scheduled" },
  { label: "Quote Only", value: "Quote Only" },
]

const sortOptions: { label: string; value: SortOption }[] = [
  { label: "Sort: Featured", value: "featured" },
  { label: "Name (A–Z)", value: "name-asc" },
  { label: "Min Qty", value: "moq-asc" },
]

const validCategories = new Set<string>(freightCategoryTabs.map((t) => t.id))

function statusBadgeClass(status: FreightBookingStatus): string {
  if (status === "Available") {
    return "border-emerald-600/25 bg-emerald-600/12 text-emerald-700 dark:text-emerald-300"
  }
  if (status === "Scheduled") {
    return "border-signal/35 bg-signal/20 text-foreground"
  }
  return "border-border bg-muted text-muted-foreground"
}

export function FreightPackagesCatalogue({
  products,
  data,
}: {
  products?: CmsProductRecord[]
  data?: Record<string, unknown>
}) {
  const catalogItems = React.useMemo(
    () =>
      (products ?? freightPackages).filter(
        (p) => !("visible" in p) || p.visible !== false
      ),
    [products]
  )
  const searchPlaceholder =
    typeof data?.searchPlaceholder === "string" && data.searchPlaceholder
      ? data.searchPlaceholder
      : "Search freight package, pallet size, tail-lift, 18T..."
  const searchParams = useSearchParams()
  const rawCat = searchParams.get("category")
  const initialCategory: FreightPackageCategory =
    rawCat && validCategories.has(rawCat)
      ? (rawCat as FreightPackageCategory)
      : "all"

  const [category, setCategory] =
    React.useState<FreightPackageCategory>(initialCategory)
  const [prevRawCat, setPrevRawCat] = React.useState(rawCat)
  const [query, setQuery] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>("all")
  const [sortBy, setSortBy] = React.useState<SortOption>("featured")
  const [viewMode, setViewMode] = React.useState<"grid" | "table">("grid")
  const [currentPage, setCurrentPage] = React.useState(1)
  const [activePackage, setActivePackage] =
    React.useState<FreightPackageItem | null>(null)
  const [basket, setBasket] = React.useState<Record<string, number>>({})

  if (rawCat !== prevRawCat) {
    setPrevRawCat(rawCat)
    setCategory(
      rawCat && validCategories.has(rawCat)
        ? (rawCat as FreightPackageCategory)
        : "all"
    )
    setCurrentPage(1)
  }

  const hasFilters =
    category !== "all" ||
    query.trim() !== "" ||
    statusFilter !== "all" ||
    sortBy !== "featured"

  function resetFilters() {
    setCategory("all")
    setQuery("")
    setStatusFilter("all")
    setSortBy("featured")
    setCurrentPage(1)
  }

  function updateBasket(item: FreightPackageItem, delta: number) {
    setBasket((prev) => {
      const current = prev[item.id] ?? 0
      const next =
        current === 0 && delta > 0
          ? item.moqUnits
          : Math.max(0, current + delta)
      if (next === 0) {
        const rest = { ...prev }
        delete rest[item.id]
        return rest
      }
      return { ...prev, [item.id]: next }
    })
  }

  function removeItem(itemId: string) {
    setBasket((prev) => {
      const rest = { ...prev }
      delete rest[itemId]
      return rest
    })
  }

  const filteredItems = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = catalogItems.filter((item) => {
      if (category !== "all" && item.category !== category) return false
      if (statusFilter !== "all" && item.availability !== statusFilter) {
        return false
      }
      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.loadSpec.toLowerCase().includes(q) ||
        item.handlingType.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      )
    })

    if (sortBy === "name-asc") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name))
    }
    if (sortBy === "moq-asc") {
      return [...list].sort((a, b) => a.moqUnits - b.moqUnits)
    }
    return list
  }, [catalogItems, category, query, statusFilter, sortBy])

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedItems = filteredItems.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  )

  const basketEntries = React.useMemo(() => {
    return Object.entries(basket)
      .map(([id, qty]) => ({
        item: catalogItems.find((p) => p.id === id),
        qty,
      }))
      .filter(
        (entry): entry is { item: FreightPackageItem; qty: number } =>
          Boolean(entry.item && entry.qty > 0)
      )
  }, [basket, catalogItems])

  const totalUnits = basketEntries.reduce((sum, e) => sum + e.qty, 0)

  const quoteHref = React.useMemo(() => {
    if (basketEntries.length === 0) return "/quote"
    const summaryText = basketEntries
      .map((e) => `${e.qty}× ${e.item.name}`)
      .join(", ")
    const noteLines = basketEntries.map(
      (e) =>
        `• ${e.item.sku} | ${e.item.name} (${e.item.loadSpec}) — Qty: ${e.qty}`
    )
    const params = new URLSearchParams()
    params.set("load", summaryText)
    params.set(
      "notes",
      `Selected Freight Packages / Supplies:\n${noteLines.join("\n")}`
    )
    return `/quote?${params.toString()}`
  }, [basketEntries])

  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-8">
        {/* Dispatch Navy Ribbon Control Header (Style #4 — Distinct Two-Tone Strip + Segmented Availability Switcher) */}
        <div className="overflow-hidden rounded-2xl border shadow-xs">
          {/* Dark Navy Dispatch Ribbon */}
          <div className="flex flex-col gap-4 bg-navy-deep px-5 py-4 text-navy-deep-foreground lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 lg:max-w-md">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-white/60" />
              <Input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setCurrentPage(1)
                }}
                placeholder={searchPlaceholder}
                aria-label="Search freight packages and pallet supplies"
                className="border-white/20 bg-white/10 pl-10 text-white placeholder:text-white/55 focus-visible:border-signal focus-visible:ring-signal/40"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Segmented Status Switcher */}
              <div className="inline-flex flex-wrap rounded-lg bg-white/10 p-1">
                {statusSegments.map((seg) => {
                  const active = statusFilter === seg.value
                  return (
                    <button
                      key={seg.value}
                      type="button"
                      onClick={() => {
                        setStatusFilter(seg.value)
                        setCurrentPage(1)
                      }}
                      className={cn(
                        "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                        active
                          ? "bg-signal font-semibold text-signal-foreground shadow-xs"
                          : "text-white/80 hover:text-white"
                      )}
                    >
                      {seg.label}
                    </button>
                  )
                })}
              </div>

              <div className="inline-flex rounded-lg border border-white/15 bg-white/10 p-1">
                <Button
                  type="button"
                  variant={viewMode === "grid" ? "signal" : "ghost"}
                  size="xs"
                  className={
                    viewMode === "grid" ? "" : "text-white hover:bg-white/10"
                  }
                  onClick={() => setViewMode("grid")}
                >
                  <LayoutGridIcon data-icon="inline-start" />
                  Cards
                </Button>
                <Button
                  type="button"
                  variant={viewMode === "table" ? "signal" : "ghost"}
                  size="xs"
                  className={
                    viewMode === "table" ? "" : "text-white hover:bg-white/10"
                  }
                  onClick={() => setViewMode("table")}
                >
                  <ListIcon data-icon="inline-start" />
                  Tariff Table
                </Button>
              </div>
            </div>
          </div>

          {/* Lower Clean Category Pill Strip + Sort */}
          <div className="flex flex-col justify-between gap-3 bg-card px-5 py-3.5 md:flex-row md:items-center">
            <div className="flex flex-wrap items-center gap-2">
              {freightCategoryTabs.map((tab) => {
                const count =
                  tab.id === "all"
                    ? catalogItems.length
                    : catalogItems.filter((p) => p.category === tab.id).length
                const active = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setCategory(tab.id)
                      setCurrentPage(1)
                    }}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    )}
                  >
                    <span>{tab.label}</span>
                    <span className="font-mono text-[10px] opacity-80">
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-3">
              <Select
                value={sortBy}
                onValueChange={(val) => {
                  setSortBy((val ?? "featured") as SortOption)
                  setCurrentPage(1)
                }}
                items={sortOptions}
              >
                <SelectTrigger
                  aria-label="Sort freight packages"
                  size="sm"
                  className="w-40"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {sortOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>

              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  <RotateCcwIcon className="size-3" />
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Count Meta */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-mono">
            Showing{" "}
            <strong className="text-foreground">
              {filteredItems.length === 0
                ? 0
                : (safePage - 1) * PAGE_SIZE + 1}
              –{Math.min(safePage * PAGE_SIZE, filteredItems.length)}
            </strong>{" "}
            of {filteredItems.length} freight options
          </span>
          <span className="font-mono">
            SIC 49410 · WV10 0LG Quote-Led Dispatch
          </span>
        </div>

        {/* Results */}
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-3xl border bg-card px-6 py-16 text-center">
            <p className="type-h3 text-foreground">
              No Freight Packages Matched Your Filter
            </p>
            <p className="max-w-lg text-sm text-muted-foreground">
              Clear your filters or specify a custom load configuration directly
              on our Request Freight Quote page.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" onClick={resetFilters}>
                Reset Filters
              </Button>
              <Button
                variant="signal"
                render={<Link href="/quote" />}
                nativeButton={false}
              >
                Request Custom Freight Quote
              </Button>
            </div>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {paginatedItems.map((item) => {
              const queued = basket[item.id] ?? 0
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-md"
                >
                  <div>
                    <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 hover:scale-[1.03]"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge
                          variant="outline"
                          className="border-white/25 bg-navy-deep/90 font-mono text-[11px] text-white backdrop-blur-xs"
                        >
                          {item.sku}
                        </Badge>
                      </div>
                      <div className="absolute top-3 right-3">
                        <Badge
                          variant="outline"
                          className={cn(
                            "bg-card/95 text-[11px] font-semibold backdrop-blur-xs",
                            statusBadgeClass(item.availability)
                          )}
                        >
                          {item.availability}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 p-6">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-semibold text-signal uppercase">
                          {item.categoryLabel}
                        </span>
                        <span className="font-mono text-muted-foreground">
                          {item.sicCode}
                        </span>
                      </div>

                      <h2 className="type-h3 text-foreground">
                        <button
                          type="button"
                          onClick={() => setActivePackage(item)}
                          className="text-left transition-colors hover:text-primary"
                        >
                          {item.name}
                        </button>
                      </h2>

                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>

                      <dl className="grid grid-cols-2 gap-2.5 rounded-xl border bg-surface-subtle p-3.5 text-xs">
                        <div>
                          <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                            Payload / Spec
                          </dt>
                          <dd className="mt-0.5 font-semibold text-foreground">
                            {item.loadSpec}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                            Handling
                          </dt>
                          <dd className="mt-0.5 font-semibold text-foreground">
                            {item.handlingType}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t bg-muted/30 px-6 py-4">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setActivePackage(item)}
                    >
                      <EyeIcon data-icon="inline-start" />
                      Specs
                    </Button>

                    {queued === 0 ? (
                      <Button
                        type="button"
                        variant="default"
                        size="sm"
                        onClick={() => updateBasket(item, 1)}
                      >
                        <PlusIcon data-icon="inline-start" />
                        Add ({item.moqUnits}) to Manifest
                      </Button>
                    ) : (
                      <div className="inline-flex items-center gap-1 rounded-lg border bg-card p-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          onClick={() => updateBasket(item, -1)}
                        >
                          <MinusIcon />
                        </Button>
                        <span className="min-w-14 text-center font-mono text-xs font-bold text-primary">
                          {queued} qty
                        </span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          onClick={() => updateBasket(item, 1)}
                        >
                          <PlusIcon />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border bg-card shadow-xs">
            <Table>
              <TableHeader>
                <TableRow className="bg-surface-subtle hover:bg-surface-subtle">
                  <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                    Code
                  </TableHead>
                  <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                    Freight Package / Supply
                  </TableHead>
                  <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                    Capacity / Payload
                  </TableHead>
                  <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                    Min Booking
                  </TableHead>
                  <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                    Status
                  </TableHead>
                  <TableHead className="px-4 py-3.5 text-right font-mono text-xs uppercase">
                    Manifest
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedItems.map((item) => {
                  const queued = basket[item.id] ?? 0
                  return (
                    <TableRow key={item.id}>
                      <TableCell className="px-4 py-4 font-mono text-xs font-semibold text-primary">
                        {item.sku}
                      </TableCell>
                      <TableCell className="px-4 py-4">
                        <button
                          type="button"
                          onClick={() => setActivePackage(item)}
                          className="text-left font-semibold text-foreground hover:text-primary hover:underline"
                        >
                          {item.name}
                        </button>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {item.categoryLabel} · {item.handlingType}
                        </p>
                      </TableCell>
                      <TableCell className="px-4 py-4 text-xs font-medium text-foreground">
                        {item.loadSpec}
                      </TableCell>
                      <TableCell className="px-4 py-4 font-mono text-xs text-muted-foreground">
                        {item.moqUnits} unit{item.moqUnits > 1 ? "s" : ""}
                      </TableCell>
                      <TableCell className="px-4 py-4">
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-[11px] font-semibold",
                            statusBadgeClass(item.availability)
                          )}
                        >
                          {item.availability}
                        </Badge>
                      </TableCell>
                      <TableCell className="px-4 py-4 text-right">
                        <div className="inline-flex items-center justify-end gap-2">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => setActivePackage(item)}
                          >
                            <EyeIcon />
                          </Button>
                          {queued === 0 ? (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => updateBasket(item, 1)}
                            >
                              <PlusIcon data-icon="inline-start" />
                              Add ({item.moqUnits})
                            </Button>
                          ) : (
                            <div className="inline-flex items-center gap-1 rounded-lg border bg-background p-0.5">
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                onClick={() => updateBasket(item, -1)}
                              >
                                <MinusIcon />
                              </Button>
                              <span className="min-w-12 text-center font-mono text-xs font-bold text-primary">
                                {queued}
                              </span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                onClick={() => updateBasket(item, 1)}
                              >
                                <PlusIcon />
                              </Button>
                            </div>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        )}

        {/* Pagination Bar */}
        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-surface-subtle px-5 py-3.5">
            <span className="font-mono text-xs text-muted-foreground">
              Page {safePage} of {totalPages}
            </span>
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={safePage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeftIcon data-icon="inline-start" />
                Prev
              </Button>
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1
                return (
                  <Button
                    key={pageNum}
                    type="button"
                    variant={pageNum === safePage ? "signal" : "ghost"}
                    size="sm"
                    onClick={() => setCurrentPage(pageNum)}
                    className="min-w-9 font-mono"
                  >
                    {pageNum}
                  </Button>
                )
              })}
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={safePage >= totalPages}
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
              >
                Next
                <ChevronRightIcon data-icon="inline-end" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Freight Specification Dialog */}
      <Dialog
        open={Boolean(activePackage)}
        onOpenChange={(open) => {
          if (!open) setActivePackage(null)
        }}
      >
        {activePackage && (
          <DialogContent className="max-h-[90vh] overflow-y-auto p-6 sm:max-w-2xl">
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="font-mono text-xs">
                  {activePackage.sku}
                </Badge>
                <Badge variant="signal" className="font-mono text-xs">
                  {activePackage.sicCode}
                </Badge>
                <Badge
                  variant="outline"
                  className={cn(
                    "text-xs font-semibold",
                    statusBadgeClass(activePackage.availability)
                  )}
                >
                  {activePackage.availability}
                </Badge>
              </div>
              <DialogTitle className="pt-2 font-heading text-2xl text-foreground">
                {activePackage.name}
              </DialogTitle>
              <DialogDescription className="text-sm leading-relaxed">
                {activePackage.description}
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-6 py-2 sm:grid-cols-12">
              <div className="relative aspect-16/10 overflow-hidden rounded-2xl border bg-muted sm:col-span-5 sm:aspect-square">
                <Image
                  src={activePackage.image}
                  alt={activePackage.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-4 sm:col-span-7">
                <dl className="grid grid-cols-2 gap-3 rounded-2xl border bg-surface-subtle p-4 text-xs">
                  <div>
                    <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                      Load Capacity
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground">
                      {activePackage.loadSpec}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                      Handling Spec
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground">
                      {activePackage.handlingType}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                      Allocation Style
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground">
                      {activePackage.capacityNote}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                      Minimum Booking
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground">
                      {activePackage.moqUnits} Unit(s)
                    </dd>
                  </div>
                </dl>

                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold text-primary uppercase">
                    <TruckIcon className="size-3.5" />
                    Dispatch &amp; Loading Notes
                  </h4>
                  <ul className="mt-2.5 flex flex-col gap-2 text-sm text-foreground/90">
                    {activePackage.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2">
                        <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-signal" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <DialogFooter className="mt-2 border-t pt-4 sm:justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <PackageIcon className="size-4 text-signal" />
                {activePackage.categoryLabel}
              </span>
              <Button
                type="button"
                variant="signal"
                onClick={() => {
                  updateBasket(activePackage, 1)
                  setActivePackage(null)
                }}
              >
                <PlusIcon data-icon="inline-start" />
                Add to Quote Manifest (
                {basket[activePackage.id]
                  ? `${basket[activePackage.id] + 1}`
                  : `${activePackage.moqUnits}`}
                )
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>

      {/* Sticky Freight Manifest Bar */}
      {basketEntries.length > 0 && (
        <div className="sticky bottom-4 z-30 mt-8">
          <div className="site-container">
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-navy-deep p-4 text-navy-deep-foreground shadow-2xl sm:flex-row sm:items-center sm:px-6">
              <div className="flex items-center gap-3.5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-signal text-signal-foreground">
                  <ClipboardListIcon className="size-5" />
                </div>
                <div>
                  <p className="font-heading text-base font-semibold text-white">
                    {basketEntries.length} Freight Option
                    {basketEntries.length === 1 ? "" : "s"} Queued ({totalUnits}{" "}
                    Unit{totalUnits === 1 ? "" : "s"})
                  </p>
                  <p className="text-xs text-navy-deep-foreground/75">
                    Transfer load manifest directly to Wolverhampton WV10 0LG
                    Quote Desk
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Sheet>
                  <SheetTrigger
                    render={
                      <Button
                        type="button"
                        variant="outline"
                        size="default"
                        className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                      />
                    }
                  >
                    Review Manifest
                  </SheetTrigger>
                  <SheetContent side="right" className="w-full sm:max-w-md">
                    <SheetHeader className="text-left">
                      <SheetTitle>Freight Load Manifest</SheetTitle>
                      <SheetDescription>
                        Review selected bookings or pallet supplies before
                        requesting your commercial route quote.
                      </SheetDescription>
                    </SheetHeader>

                    <div className="flex-1 overflow-y-auto px-4 py-2">
                      <div className="flex flex-col gap-3">
                        {basketEntries.map(({ item, qty }) => (
                          <div
                            key={item.id}
                            className="flex items-start justify-between gap-3 rounded-xl border bg-card p-3.5"
                          >
                            <div className="flex flex-col gap-1">
                              <span className="font-mono text-[10px] font-semibold text-primary">
                                {item.sku}
                              </span>
                              <p className="text-sm font-semibold text-foreground">
                                {item.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {item.loadSpec}
                              </p>
                              <div className="mt-2 inline-flex w-fit items-center gap-1 rounded-lg border bg-muted/40 p-0.5">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  onClick={() => updateBasket(item, -1)}
                                >
                                  <MinusIcon />
                                </Button>
                                <span className="min-w-12 text-center font-mono text-xs font-bold">
                                  {qty} qty
                                </span>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  onClick={() => updateBasket(item, 1)}
                                >
                                  <PlusIcon />
                                </Button>
                              </div>
                            </div>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-xs"
                              aria-label={`Remove ${item.name}`}
                              onClick={() => removeItem(item.id)}
                            >
                              <Trash2Icon className="text-destructive" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <SheetFooter className="border-t">
                      <Button
                        variant="signal"
                        size="lg"
                        className="w-full"
                        render={<Link href={quoteHref} />}
                        nativeButton={false}
                      >
                        Send {totalUnits} Item(s) to Freight Quote
                        <ArrowRightIcon data-icon="inline-end" />
                      </Button>
                    </SheetFooter>
                  </SheetContent>
                </Sheet>

                <Button
                  variant="signal"
                  size="default"
                  render={<Link href={quoteHref} />}
                  nativeButton={false}
                >
                  Open Quote Desk
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
