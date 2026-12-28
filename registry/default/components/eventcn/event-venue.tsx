import * as React from "react"

import { EventSection } from "@/registry/default/components/eventcn/event-section"
import {
  getLabels,
  type EventLabels,
} from "@/registry/default/lib/eventcn/labels"
import type {
  EventLocale,
  EventVenue as Venue,
} from "@/registry/default/lib/eventcn/types"
import { getLinkProps } from "@/registry/default/lib/eventcn/utils"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

function EventVenue({
  venue,
  locale = "en",
  labels: labelOverrides,
  title,
  ...props
}: Omit<React.ComponentProps<typeof EventSection>, "children" | "layout"> & {
  venue: Venue
  locale?: EventLocale
  labels?: Partial<EventLabels>
}) {
  const labels = getLabels(locale, labelOverrides)
  const hasDirections = venue.directions && venue.directions.length > 0
  const hasAccessibility = venue.accessibility && venue.accessibility.length > 0

  return (
    <EventSection
      data-slot="event-venue"
      title={title ?? labels.venue}
      {...props}
    >
      <div className="flex flex-col gap-12">
        <div
          className={cn(
            "grid bg-primary text-primary-foreground",
            venue.embedUrl && "@3xl:grid-cols-2"
          )}
        >
          <div className="flex flex-col items-start justify-between gap-10 p-6 @3xl:p-10">
            <address className="flex flex-col gap-4 not-italic">
              <span className="event-display text-4xl text-balance @3xl:text-6xl">
                {venue.name}
              </span>
              <span className="max-w-prose text-lg">
                {venue.address}
                <br />
                {venue.city}
              </span>
            </address>
            {venue.mapUrl && (
              <Button
                render={<a {...getLinkProps(venue.mapUrl)} />}
                className="h-12 bg-primary-foreground px-5 text-base text-primary hover:bg-primary-foreground/85"
              >
                {labels.openMap}
                <span className="sr-only"> ({labels.opensInNewTab})</span>
              </Button>
            )}
          </div>
          {venue.embedUrl && (
            <iframe
              src={venue.embedUrl}
              title={`${labels.map}: ${venue.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-80 w-full border-0"
            />
          )}
        </div>

        {(hasDirections || hasAccessibility) && (
          <div className="grid gap-12 @3xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] @3xl:gap-16">
            {hasDirections && (
              <div className="flex flex-col gap-4">
                <h3 className="text-2xl font-semibold">
                  {labels.gettingThere}
                </h3>
                <dl className="flex flex-col border-t">
                  {venue.directions?.map((item) => (
                    <div
                      key={item.title}
                      className="grid gap-x-8 gap-y-1 border-b py-4 text-base @xl:grid-cols-[10rem_minmax(0,1fr)]"
                    >
                      <dt className="text-lg font-medium">{item.title}</dt>
                      <dd>{item.description}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {hasAccessibility && (
              <div className="flex flex-col gap-4">
                <h3 className="text-2xl font-semibold">
                  {labels.accessibility}
                </h3>
                <ul className="flex list-disc flex-col gap-2 pl-5 text-base marker:text-primary">
                  {venue.accessibility?.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </EventSection>
  )
}

export { EventVenue }
