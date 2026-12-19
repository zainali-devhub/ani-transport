import Link from "next/link"
import { ArrowLeftIcon, ArrowRightIcon, TruckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function NotFoundPage() {
  return (
    <main className="section-pad flex flex-1 items-center justify-center bg-background">
      <div className="site-container flex max-w-2xl flex-col items-center gap-6 text-center">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-primary">
          <TruckIcon className="size-7" />
        </div>
        <Badge variant="outline" className="font-mono">
          404 · Route Not Found
        </Badge>
        <h1 className="type-h1 text-foreground">
          This Page Could Not Be Located.
        </h1>
        <p className="type-lead text-muted-foreground">
          The page you requested may have moved or does not exist. Return to
          our home page or go directly to our freight quotation desk.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Button
            variant="default"
            size="lg"
            render={<Link href="/" />}
            nativeButton={false}
          >
            <ArrowLeftIcon data-icon="inline-start" />
            Back to Home
          </Button>
          <Button
            variant="signal"
            size="lg"
            render={<Link href="/quote" />}
            nativeButton={false}
          >
            Request Freight Quote
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </main>
  )
}
