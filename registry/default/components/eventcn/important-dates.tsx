"use client"

import * as React from "react"

import { EventSection } from "@/registry/default/components/eventcn/event-section"
import { useNow } from "@/registry/default/hooks/eventcn/use-now"
import {
  getLabels,
  type EventLabels,
} from "@/registry/default/lib/eventcn/labels"
import type {
  EventDeadline,
  EventLocale,
} from "@/registry/default/lib/eventcn/types"
import { formatDate } from "@/registry/default/lib/eventcn/utils"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

function ImportantDates({
  dates,
  timeZone,
  locale = "en",
  labels: labelOverrides,
  title,
  ...props
}: Omit<React.ComponentProps<typeof EventSection>, "children" | "layout"> & {
  dates: EventDeadline[]
  timeZone: string
  locale?: EventLocale
  labels?: Partial<EventLabels>
}) {
  const labels = getLabels(locale, labelOverrides)
  const now = useNow(60_000)
  const sorted = [...dates].sort(
    (a, b) => Date.parse(a.date) - Date.parse(b.date)
  )
  const nextId =
    now === null
      ? undefined
      : sorted.find((item) => Date.parse(item.date) > now)?.id

  return (
    <EventSection
      data-slot="important-dates"
      layout="split"
      title={title ?? labels.importantDates}
      {...props}
    >
      <ol className="flex flex-col border-t">
        {sorted.map((item) => {
          const isPast = now !== null && Date.parse(item.date) <= now
          const isNext = item.id === nextId
          return (
            <li
              key={item.id}
              data-state={isPast ? "past" : isNext ? "next" : "upcoming"}
              className="grid gap-x-8 gap-y-2 border-b py-6 @xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
            >
              <p
                className={cn(
                  "event-display text-3xl",
                  isPast && "text-muted-foreground"
                )}
              >
                <time dateTime={item.date}>
                  {formatDate(item.date, timeZone, locale, {
                    day: "numeric",
                    month: "short",
                  })}
                </time>
              </p>
              <div className="flex flex-col gap-1">
                <h3 className="flex flex-wrap items-center gap-3 text-xl font-medium">
                  {item.title}
                  {isNext && (
                    <Badge className="h-6 text-sm">{labels.nextDeadline}</Badge>
                  )}
                  {isPast && (
                    <Badge variant="outline" className="h-6 text-sm">
                      {labels.passed}
                    </Badge>
                  )}
                </h3>
                {item.previousDate && (
                  <p className="text-base">
                    {labels.extendedFrom}{" "}
                    <s>
                      <time dateTime={item.previousDate}>
                        {formatDate(item.previousDate, timeZone, locale, {
                          day: "numeric",
                          month: "long",
                        })}
                      </time>
                    </s>
                  </p>
                )}
                {item.description && (
                  <p className="max-w-prose text-base text-muted-foreground">
                    {item.description}
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </EventSection>
  )
}

export { ImportantDates }
