import * as React from "react"

import { EventSection } from "@/registry/default/components/eventcn/event-section"
import {
  getLabels,
  type EventLabels,
} from "@/registry/default/lib/eventcn/labels"
import type {
  EventLink,
  EventLocale,
  EventSponsor,
  EventSponsorTier,
} from "@/registry/default/lib/eventcn/types"
import { getLinkProps, isExternal } from "@/registry/default/lib/eventcn/utils"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const sizes = {
  lg: {
    grid: "@2xl:grid-cols-2",
    item: "min-h-40 text-3xl @3xl:text-4xl [&_svg]:h-14",
  },
  md: {
    grid: "grid-cols-2 @3xl:grid-cols-3",
    item: "min-h-28 text-xl @3xl:text-2xl [&_svg]:h-10",
  },
  sm: {
    grid: "grid-cols-2 @2xl:grid-cols-3 @4xl:grid-cols-5",
    item: "min-h-20 text-lg [&_svg]:h-7",
  },
}

function EventSponsors({
  tiers,
  action,
  locale = "en",
  labels: labelOverrides,
  title,
  ...props
}: Omit<React.ComponentProps<typeof EventSection>, "children" | "layout"> & {
  tiers: EventSponsorTier[]
  /** A link for whoever wants to sponsor the event. */
  action?: EventLink
  locale?: EventLocale
  labels?: Partial<EventLabels>
}) {
  const labels = getLabels(locale, labelOverrides)

  return (
    <EventSection
      data-slot="event-sponsors"
      title={title ?? labels.sponsors}
      {...props}
    >
      <div className="flex flex-col gap-10">
        {tiers.map((tier) => {
          const size = sizes[tier.size ?? "md"]
          return (
            <div key={tier.title} className="flex flex-col gap-4">
              <h3 className="text-lg font-medium">{tier.title}</h3>
              <ul className={cn("grid border-t border-l", size.grid)}>
                {tier.sponsors.map((sponsor) => (
                  <li key={sponsor.name} className="border-r border-b">
                    <Sponsor
                      sponsor={sponsor}
                      newTab={labels.opensInNewTab}
                      className={size.item}
                    />
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
        {action && (
          <Button
            variant="outline"
            render={<a {...getLinkProps(action.href)} />}
            className="h-12 self-start px-5 text-base"
          >
            {action.label}
          </Button>
        )}
      </div>
    </EventSection>
  )
}

function Sponsor({
  sponsor,
  newTab,
  className,
}: {
  sponsor: EventSponsor
  newTab: string
  className?: string
}) {
  const styles = cn(
    "flex h-full items-center justify-center p-6 text-center font-semibold text-balance",
    className
  )
  const content = sponsor.logo ? (
    <>
      <span aria-hidden="true">{sponsor.logo}</span>
      <span className="sr-only">{sponsor.name}</span>
    </>
  ) : (
    sponsor.name
  )

  if (!sponsor.href) return <div className={styles}>{content}</div>

  return (
    <a
      {...getLinkProps(sponsor.href)}
      className={cn(
        styles,
        "transition-colors outline-none hover:bg-primary hover:text-primary-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
      )}
    >
      {content}
      {isExternal(sponsor.href) && <span className="sr-only"> ({newTab})</span>}
    </a>
  )
}

export { EventSponsors }
