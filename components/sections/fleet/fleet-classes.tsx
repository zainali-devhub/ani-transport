"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, CheckIcon, DoorOpenIcon, PackageIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  standardVehicleClasses,
  type VehicleClass,
} from "@/data/services-fleet-data"

type FleetFilter = "all" | VehicleClass["category"]

interface FleetClassesProps {
  data?: Record<string, unknown>
}

export function FleetClasses({ data }: FleetClassesProps) {
  const [filter, setFilter] = React.useState<FleetFilter>("all")

  const eyebrow = String(data?.eyebrow || "Vehicle Configuration Guide")
  const headline = String(
    data?.headline ||
      "Commercial Vehicle Classes Matched to Your Load & Site Access."
  )
  const description = String(
    data?.description ||
      "When you submit a freight enquiry, our dispatch team recommends the most cost-effective UK commercial vehicle class based on your pallet count, weight, and loading bay access."
  )
  const vehicles: VehicleClass[] =
    Array.isArray(data?.vehicles) && data.vehicles.length > 0
      ? (data.vehicles as VehicleClass[])
      : standardVehicleClasses

  const filteredVehicles =
    filter === "all"
      ? vehicles
      : vehicles.filter((v) => v.category === filter)

  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-3xl flex-col gap-3">
            <p className="type-eyebrow text-signal">{eyebrow}</p>
            <h2 className="type-h2 text-foreground">{headline}</h2>
            <p className="type-body text-muted-foreground">{description}</p>
          </div>

          <Tabs
            value={filter}
            onValueChange={(val) => setFilter(val as FleetFilter)}
          >
            <TabsList>
              <TabsTrigger value="all">All Classes</TabsTrigger>
              <TabsTrigger value="vans">Express Vans</TabsTrigger>
              <TabsTrigger value="rigid">Rigid Trucks</TabsTrigger>
              <TabsTrigger value="artic">Articulated</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {filteredVehicles.map((vehicle) => (
            <Card key={vehicle.id} className="justify-between">
              <div className="relative aspect-16/9 w-full overflow-hidden bg-muted">
                {vehicle.image && (
                  <Image
                    src={vehicle.image}
                    alt={vehicle.imageAlt || vehicle.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover/card:scale-[1.03]"
                  />
                )}
                <div className="absolute top-3 left-3">
                  <Badge variant="signal">{vehicle.badge}</Badge>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-xl md:text-2xl">
                  {vehicle.name}
                </CardTitle>
                <CardDescription className="type-body">
                  {vehicle.summary}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-col gap-5">
                <div className="grid gap-3 rounded-xl bg-muted/60 p-4 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <PackageIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                    <div>
                      <p className="font-mono text-[11px] text-muted-foreground uppercase">
                        Load Profile
                      </p>
                      <p className="text-sm font-medium text-foreground">
                        {vehicle.loadProfile}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <DoorOpenIcon className="mt-0.5 size-4 shrink-0 text-signal" />
                    <div>
                      <p className="font-mono text-[11px] text-muted-foreground uppercase">
                        Loading Access
                      </p>
                      <p className="text-sm font-medium text-foreground">
                        {vehicle.accessType}
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="flex flex-col gap-2">
                  <p className="text-sm font-semibold text-foreground">
                    Best Suited For:
                  </p>
                  <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                    {(vehicle.bestSuitedFor ?? []).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckIcon className="mt-0.5 size-4 shrink-0 text-signal" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>

              <CardFooter className="justify-between">
                <span className="font-mono text-xs text-muted-foreground">
                  Available via Quote Request
                </span>
                <Button
                  variant="default"
                  size="sm"
                  render={<Link href={`/quote?vehicle=${vehicle.id}`} />}
                  nativeButton={false}
                >
                  Book This Class
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
