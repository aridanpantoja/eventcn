import * as React from "react"

import {
  getLabels,
  type EventLabels,
} from "@/registry/default/lib/eventcn/labels"
import type {
  EventLocale,
  EventSession,
  EventSpeaker,
  EventTrack,
} from "@/registry/default/lib/eventcn/types"
import {
  formatDate,
  formatTime,
  getLinkProps,
  isExternal,
} from "@/registry/default/lib/eventcn/utils"
import { cn } from "@/lib/utils"

function SessionDetail({
  session,
  speakers = [],
  tracks = [],
  timeZone,
  locale = "en",
  labels: labelOverrides,
  renderTitle = (title, className) => <h2 className={className}>{title}</h2>,
  className,
  children,
  ...props
}: React.ComponentProps<"article"> & {
  session: EventSession
  speakers?: EventSpeaker[]
  tracks?: EventTrack[]
  timeZone: string
  locale?: EventLocale
  labels?: Partial<EventLabels>
  /** Replace the `h2`, for a page's `h1` or a dialog's title. */
  renderTitle?: (title: string, className: string) => React.ReactNode
}) {
  const labels = getLabels(locale, labelOverrides)
  const track = tracks.find((item) => item.id === session.trackId)
  const people = (session.speakerIds ?? [])
    .map((id) => speakers.find((speaker) => speaker.id === id))
    .filter((speaker) => speaker !== undefined)
  const facts = [session.room, track?.name, session.format, session.level]
    .filter(Boolean)
    .join(", ")

  return (
    <article
      data-slot="session-detail"
      className={cn("flex flex-col gap-6", className)}
      {...props}
    >
      <header className="flex flex-col gap-4">
        {renderTitle(
          session.title,
          "event-display text-3xl text-balance sm:text-4xl"
        )}
        <div className="flex flex-col gap-1 text-base">
          <p className="font-medium tabular-nums">
            <time dateTime={session.start}>
              {formatDate(session.start, timeZone, locale, {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
              , {formatTime(session.start, timeZone, locale)}
            </time>{" "}
            –{" "}
            <time dateTime={session.end}>
              {formatTime(session.end, timeZone, locale)}
            </time>
          </p>
          {facts && <p className="text-muted-foreground">{facts}</p>}
        </div>
      </header>
      {session.abstract && (
        <div className="flex max-w-prose flex-col gap-4 text-base leading-relaxed">
          {session.abstract.split(/\n{2,}/).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      )}
      {people.length > 0 && (
        <ul className="flex flex-col border-t">
          {people.map((speaker) => (
            <li key={speaker.id} className="flex flex-col gap-1 border-b py-4">
              <p className="text-lg font-medium">{speaker.name}</p>
              {(speaker.role || speaker.organization) && (
                <p className="text-muted-foreground">
                  {[speaker.role, speaker.organization]
                    .filter(Boolean)
                    .join(", ")}
                </p>
              )}
              {speaker.bio && (
                <p className="mt-1 max-w-prose text-base">{speaker.bio}</p>
              )}
            </li>
          ))}
        </ul>
      )}
      {session.links && session.links.length > 0 && (
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {session.links.map((link) => (
            <li key={link.href}>
              <a
                {...getLinkProps(link.href)}
                className="inline-flex min-h-11 items-center rounded-sm text-base font-medium underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {link.label}
                {isExternal(link.href) && (
                  <span className="sr-only"> ({labels.opensInNewTab})</span>
                )}
              </a>
            </li>
          ))}
        </ul>
      )}
      {children}
    </article>
  )
}

export { SessionDetail }
