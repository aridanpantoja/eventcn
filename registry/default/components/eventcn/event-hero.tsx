import * as React from "react"

import {
  formatDateRange,
  getLinkProps,
} from "@/registry/default/lib/eventcn/utils"
import type {
  EventLink,
  EventLocale,
} from "@/registry/default/lib/eventcn/types"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

function EventHero({
  title,
  description,
  start,
  end,
  timeZone,
  location,
  actions = [],
  art,
  locale = "en",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  start: string
  end: string
  timeZone: string
  location?: string
  /** The first one is the main action. */
  actions?: EventLink[]
  /** Fills the poster behind the text. Hidden from assistive technology. */
  art?: React.ReactNode
  locale?: EventLocale
}) {
  return (
    <section
      data-slot="event-hero"
      className={cn(
        "@container relative isolate flex min-h-[min(44rem,88svh)] w-full flex-col overflow-hidden bg-primary text-primary-foreground",
        className
      )}
      {...props}
    >
      {art && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          {art}
        </div>
      )}
      <div className="flex flex-1 flex-col justify-between gap-16 px-5 py-8 @3xl:px-10 @3xl:py-10">
        <h1 className="max-w-[14ch] event-display text-[clamp(3rem,11cqi,8.5rem)] text-balance">
          {title}
        </h1>
        <div className="grid gap-8 @3xl:grid-cols-2 @3xl:items-end">
          <div className="flex flex-col gap-1 text-xl font-medium @3xl:text-2xl">
            <p>
              <time dateTime={start}>
                {formatDateRange(start, end, timeZone, locale)}
              </time>
            </p>
            {location && <p>{location}</p>}
          </div>
          <div className="flex flex-col gap-6">
            {description && (
              <p className="max-w-prose text-lg text-pretty">{description}</p>
            )}
            {actions.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {actions.map((action, index) => (
                  <Button
                    key={action.href}
                    render={<a {...getLinkProps(action.href)} />}
                    className={cn(
                      "h-12 px-5 text-base",
                      index === 0
                        ? "bg-primary-foreground text-primary hover:bg-primary-foreground/85"
                        : "border-primary-foreground bg-primary text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                    )}
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
            )}
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}

export { EventHero }
