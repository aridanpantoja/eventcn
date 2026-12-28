import * as React from "react"
import { CheckIcon } from "lucide-react"

import { EventSection } from "@/registry/default/components/eventcn/event-section"
import {
  getLabels,
  type EventLabels,
} from "@/registry/default/lib/eventcn/labels"
import type {
  EventLocale,
  EventTicket,
} from "@/registry/default/lib/eventcn/types"
import { getLinkProps } from "@/registry/default/lib/eventcn/utils"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

function EventTickets({
  tickets,
  currency,
  locale = "en",
  labels: labelOverrides,
  title,
  ...props
}: Omit<React.ComponentProps<typeof EventSection>, "children" | "layout"> & {
  tickets: EventTicket[]
  /** ISO 4217 code, like `BRL`. */
  currency: string
  locale?: EventLocale
  labels?: Partial<EventLabels>
}) {
  const labels = getLabels(locale, labelOverrides)

  function formatPrice(price: number) {
    return price === 0
      ? labels.free
      : new Intl.NumberFormat(locale, {
          style: "currency",
          currency,
          minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
        }).format(price)
  }

  return (
    <EventSection
      data-slot="event-tickets"
      title={title ?? labels.tickets}
      {...props}
    >
      <ul className="flex flex-col border-t">
        {tickets.map((ticket) => {
          const status = ticket.status ?? "available"
          return (
            <li
              key={ticket.id}
              data-status={status}
              className="grid gap-x-10 gap-y-5 border-b py-8 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_11rem] @3xl:items-start"
            >
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-semibold">{ticket.name}</h3>
                <p
                  className={cn(
                    "event-display text-5xl tabular-nums",
                    status === "sold-out" &&
                      "text-muted-foreground line-through"
                  )}
                >
                  {formatPrice(ticket.price)}
                </p>
              </div>
              <div className="flex flex-col gap-3 text-base">
                {ticket.description && <p>{ticket.description}</p>}
                {ticket.includes && ticket.includes.length > 0 && (
                  <ul className="flex flex-col gap-1.5">
                    {ticket.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckIcon
                          aria-hidden="true"
                          className="mt-1 size-4 shrink-0 text-primary"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {ticket.note && (
                  <p className="text-muted-foreground">{ticket.note}</p>
                )}
              </div>
              {status === "available" && ticket.href ? (
                <Button
                  render={<a {...getLinkProps(ticket.href)} />}
                  className="h-12 px-5 text-base"
                >
                  {labels.getTicket}
                  <span className="sr-only">: {ticket.name}</span>
                </Button>
              ) : (
                status !== "available" && (
                  <p className="flex min-h-12 items-center text-lg font-medium @3xl:justify-center">
                    {status === "sold-out" ? labels.soldOut : labels.comingSoon}
                  </p>
                )
              )}
            </li>
          )
        })}
      </ul>
    </EventSection>
  )
}

export { EventTickets }
