import { CallForPapers } from "@/registry/default/components/eventcn/call-for-papers"
import { EventAgenda } from "@/registry/default/components/eventcn/event-agenda"
import { EventCommittee } from "@/registry/default/components/eventcn/event-committee"
import { EventCountdown } from "@/registry/default/components/eventcn/event-countdown"
import { EventFaq } from "@/registry/default/components/eventcn/event-faq"
import { EventGallery } from "@/registry/default/components/eventcn/event-gallery"
import { EventHero } from "@/registry/default/components/eventcn/event-hero"
import { EventSpeakers } from "@/registry/default/components/eventcn/event-speakers"
import { EventSponsors } from "@/registry/default/components/eventcn/event-sponsors"
import { EventTickets } from "@/registry/default/components/eventcn/event-tickets"
import { EventVenue } from "@/registry/default/components/eventcn/event-venue"
import { ImportantDates } from "@/registry/default/components/eventcn/important-dates"
import { SessionDetail } from "@/registry/default/components/eventcn/session-detail"
import { event as conference } from "@/registry/conference/lib/event.config"
import { event as symposium } from "@/registry/symposium/lib/event.config"

import { academic } from "./academic"

const { timeZone, start, end } = conference

/** What each docs preview shows, in the default shadcn/ui theme. */
export const examples: Record<string, React.ReactNode> = {
  "event-hero": (
    <EventHero
      title="A frontend conference in Lisbon"
      description={conference.description}
      start={start}
      end={end}
      timeZone={timeZone}
      location={conference.venue.name}
      actions={[
        { label: "Get a ticket", href: "#tickets" },
        { label: "See the schedule", href: "#schedule" },
      ]}
    />
  ),
  "event-countdown": <EventCountdown start={start} end={end} />,
  "event-agenda": (
    <EventAgenda
      name={conference.name}
      sessions={conference.sessions}
      speakers={conference.speakers}
      tracks={conference.tracks}
      timeZone={timeZone}
      storageKey="preview"
    />
  ),
  "session-detail": (
    <SessionDetail
      session={conference.sessions.find(({ id }) => id === "clinic")!}
      speakers={conference.speakers}
      tracks={conference.tracks}
      timeZone={timeZone}
      renderTitle={(title, className) => <h1 className={className}>{title}</h1>}
    />
  ),
  "event-speakers": <EventSpeakers speakers={conference.speakers} />,
  "event-gallery": (
    <EventGallery
      photos={symposium.photos!.map((photo) => ({
        ...photo,
        alt: academic.photos[photo.id],
        caption: undefined,
      }))}
    />
  ),
  "call-for-papers": (
    <CallForPapers {...academic.submission} timeZone="America/Belem" />
  ),
  "important-dates": (
    <ImportantDates dates={academic.deadlines} timeZone="America/Belem" />
  ),
  "event-committee": <EventCommittee groups={academic.committee} />,
  "event-tickets": (
    <EventTickets
      tickets={conference.tickets!.items}
      currency={conference.tickets!.currency}
    />
  ),
  "event-venue": <EventVenue venue={conference.venue} />,
  "event-sponsors": (
    <EventSponsors
      tiers={conference.sponsors!}
      action={{ label: "Become a sponsor", href: "#sponsor" }}
    />
  ),
  "event-faq": <EventFaq questions={conference.questions!} />,
}
