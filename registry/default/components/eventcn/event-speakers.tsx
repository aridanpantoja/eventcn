import * as React from "react"

import { EventSection } from "@/registry/default/components/eventcn/event-section"
import {
  getLabels,
  type EventLabels,
} from "@/registry/default/lib/eventcn/labels"
import type {
  EventLocale,
  EventSpeaker,
} from "@/registry/default/lib/eventcn/types"
import {
  getInitials,
  getLinkProps,
  isExternal,
} from "@/registry/default/lib/eventcn/utils"
import { cn } from "@/lib/utils"

function EventSpeakers({
  speakers,
  locale = "en",
  labels: labelOverrides,
  title,
  ...props
}: Omit<React.ComponentProps<typeof EventSection>, "children" | "layout"> & {
  speakers: EventSpeaker[]
  locale?: EventLocale
  labels?: Partial<EventLabels>
}) {
  const labels = getLabels(locale, labelOverrides)

  return (
    <EventSection
      data-slot="event-speakers"
      title={title ?? labels.speakers}
      {...props}
    >
      <ul
        className={cn(
          "grid grid-cols-2 gap-x-4 gap-y-10 @2xl:grid-cols-3 @2xl:gap-x-6",
          // Six or nine people fill rows of three, not of four.
          (speakers.length % 3 !== 0 || speakers.length % 4 === 0) &&
            "@5xl:grid-cols-4"
        )}
      >
        {speakers.map((speaker) => (
          <li key={speaker.id} className="flex flex-col gap-4">
            {speaker.image ? (
              // eslint-disable-next-line @next/next/no-img-element -- Works in any React framework.
              <img
                src={speaker.image.src}
                alt={speaker.image.alt}
                width={speaker.image.width}
                height={speaker.image.height}
                loading="lazy"
                className="aspect-4/5 w-full object-cover"
              />
            ) : (
              <SpeakerInitials name={speaker.name} />
            )}
            <div className="flex flex-col gap-1">
              <h3 className="text-xl leading-tight font-semibold">
                {speaker.name}
              </h3>
              {(speaker.role || speaker.organization) && (
                <p className="text-base text-muted-foreground">
                  {[speaker.role, speaker.organization]
                    .filter(Boolean)
                    .join(", ")}
                </p>
              )}
              {speaker.links && speaker.links.length > 0 && (
                <ul className="flex flex-wrap gap-x-4">
                  {speaker.links.map((link) => (
                    <li key={link.href}>
                      <a
                        {...getLinkProps(link.href)}
                        className="inline-flex min-h-11 items-center rounded-sm underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        {link.label}
                        <span className="sr-only">
                          , {speaker.name}
                          {isExternal(link.href) &&
                            ` (${labels.opensInNewTab})`}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </EventSection>
  )
}

/** A poster tile for speakers who haven't sent a photo yet. */
function SpeakerInitials({ name }: { name: string }) {
  return (
    <div
      aria-hidden="true"
      className="@container flex aspect-4/5 w-full items-end overflow-hidden bg-primary text-primary-foreground"
    >
      <span className="-mb-[0.06em] pl-[4cqi] event-display text-[56cqi] leading-[0.9] whitespace-nowrap select-none">
        {getInitials(name)}
      </span>
    </div>
  )
}

export { EventSpeakers }
