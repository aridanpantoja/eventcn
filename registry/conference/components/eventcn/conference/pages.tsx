import { EventAgenda } from "@/registry/default/components/eventcn/event-agenda"
import { EventCountdown } from "@/registry/default/components/eventcn/event-countdown"
import { EventFaq } from "@/registry/default/components/eventcn/event-faq"
import { EventHero } from "@/registry/default/components/eventcn/event-hero"
import { EventSpeakers } from "@/registry/default/components/eventcn/event-speakers"
import { EventSponsors } from "@/registry/default/components/eventcn/event-sponsors"
import { EventTickets } from "@/registry/default/components/eventcn/event-tickets"
import { EventVenue } from "@/registry/default/components/eventcn/event-venue"
import { Overlap } from "@/registry/conference/components/eventcn/conference/overlap"
import { ConferenceShell } from "@/registry/conference/components/eventcn/conference/shell"
import type { EventConfig } from "@/registry/default/lib/eventcn/types"

function ConferenceHome({ event }: { event: EventConfig }) {
  const { locale, timeZone, start, end } = event

  return (
    <ConferenceShell event={event}>
      <EventHero
        title="A frontend conference in Lisbon"
        description={event.description}
        start={start}
        end={end}
        timeZone={timeZone}
        location={event.venue.name}
        locale={locale}
        art={<Overlap />}
        actions={[
          { label: "Get a ticket", href: "#tickets" },
          {
            label: "See the schedule",
            href: `${event.basePath ?? ""}/schedule`,
          },
        ]}
      />
      <div className="flex flex-col gap-24 px-5 pt-16 md:gap-36 md:px-10 md:pt-24">
        <EventSpeakers
          id="speakers"
          speakers={event.speakers}
          locale={locale}
        />
        {event.tickets && (
          <EventTickets
            id="tickets"
            tickets={event.tickets.items}
            currency={event.tickets.currency}
            locale={locale}
          />
        )}
        <EventCountdown start={start} end={end} locale={locale} />
        <EventVenue id="venue" venue={event.venue} locale={locale} />
        {event.sponsors && (
          <EventSponsors
            tiers={event.sponsors}
            action={{
              label: "Sponsor Overlap",
              href: "mailto:hi@overlap.example",
            }}
            locale={locale}
          />
        )}
        {event.questions && (
          <EventFaq questions={event.questions} locale={locale} />
        )}
      </div>
    </ConferenceShell>
  )
}

function ConferenceSchedule({ event }: { event: EventConfig }) {
  return (
    <ConferenceShell event={event}>
      <div className="px-5 pt-16 md:px-10 md:pt-24">
        <h1 className="mb-16 event-display text-7xl md:text-9xl">
          {event.name} schedule
        </h1>
        <EventAgenda
          title="Two days, two tracks"
          name={event.name}
          sessions={event.sessions}
          speakers={event.speakers}
          tracks={event.tracks}
          timeZone={event.timeZone}
          storageKey="overlap-2027"
          locale={event.locale}
        />
      </div>
    </ConferenceShell>
  )
}

export { ConferenceHome, ConferenceSchedule }
