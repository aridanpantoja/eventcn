"use client"

import * as React from "react"

import { useNow } from "@/registry/default/hooks/eventcn/use-now"
import {
  getLabels,
  type EventLabels,
} from "@/registry/default/lib/eventcn/labels"
import type { EventLocale } from "@/registry/default/lib/eventcn/types"
import { cn } from "@/lib/utils"

function getRemaining(milliseconds: number) {
  const seconds = Math.max(0, Math.floor(milliseconds / 1000))
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  }
}

const units = ["days", "hours", "minutes", "seconds"] as const

function EventCountdown({
  start,
  end,
  locale = "en",
  labels: labelOverrides,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  start: string
  end: string
  locale?: EventLocale
  labels?: Partial<EventLabels>
}) {
  const labels = getLabels(locale, labelOverrides)
  const now = useNow()

  if (now !== null && now >= Date.parse(start)) {
    return (
      <div
        data-slot="event-countdown"
        data-state={now < Date.parse(end) ? "live" : "ended"}
        className={cn("event-display text-4xl", className)}
        {...props}
      >
        {now < Date.parse(end) ? labels.happeningNow : labels.eventEnded}
      </div>
    )
  }

  const remaining = now === null ? null : getRemaining(Date.parse(start) - now)

  return (
    <div
      data-slot="event-countdown"
      data-state="upcoming"
      role="timer"
      aria-label={labels.countdown}
      className={cn("@container w-full", className)}
      {...props}
    >
      <dl className="grid grid-cols-2 border-t @lg:grid-cols-4">
        {units.map((unit) => (
          <div
            key={unit}
            className="flex flex-col-reverse gap-1 border-b py-4 @lg:border-b-0"
          >
            <dt className="text-base text-muted-foreground">{labels[unit]}</dt>
            <dd className="event-display text-6xl tabular-nums @3xl:text-8xl">
              {remaining ? (
                String(remaining[unit]).padStart(2, "0")
              ) : (
                <span className="opacity-0">00</span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export { EventCountdown }
