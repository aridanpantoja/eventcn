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
import {
  SymposiumSections,
  SymposiumShell,
} from "@/registry/symposium/components/eventcn/symposium/shell"
import { Tide } from "@/registry/symposium/components/eventcn/symposium/tide"
import type { EventConfig } from "@/registry/default/lib/eventcn/types"

type PageProps = { event: EventConfig }

function SymposiumHome({ event }: PageProps) {
  const { locale, timeZone, start, end } = event

  return (
    <SymposiumShell event={event}>
      <EventHero
        title="Simpósio de computação em Belém"
        description={event.description}
        start={start}
        end={end}
        timeZone={timeZone}
        location={event.venue.name}
        locale={locale}
        art={<Tide />}
        actions={[
          ...(event.register ? [event.register] : []),
          {
            label: "Ver programação",
            href: `${event.basePath ?? ""}/programacao`,
          },
        ]}
      />
      <SymposiumSections>
        <EventCountdown start={start} end={end} locale={locale} />
        {event.deadlines && (
          <ImportantDates
            dates={event.deadlines}
            timeZone={timeZone}
            locale={locale}
          />
        )}
        <EventSpeakers speakers={event.speakers} locale={locale} />
        {event.tickets && (
          <EventTickets
            tickets={event.tickets.items}
            currency={event.tickets.currency}
            locale={locale}
          />
        )}
        <EventVenue venue={event.venue} locale={locale} />
        {event.questions && (
          <EventFaq questions={event.questions} locale={locale} />
        )}
        {event.sponsors && (
          <EventSponsors
            tiers={event.sponsors}
            title="Realização e apoio"
            locale={locale}
          />
        )}
      </SymposiumSections>
    </SymposiumShell>
  )
}

function SymposiumSchedule({ event }: PageProps) {
  return (
    <SymposiumShell event={event}>
      <SymposiumTitle>Programação do {event.name}</SymposiumTitle>
      <SymposiumSections>
        <EventAgenda
          title="Atividades por dia"
          name={event.name}
          sessions={event.sessions}
          speakers={event.speakers}
          tracks={event.tracks}
          timeZone={event.timeZone}
          storageKey="estuario-2027"
          locale={event.locale}
        />
      </SymposiumSections>
    </SymposiumShell>
  )
}

function SymposiumSubmission({ event }: PageProps) {
  const { locale, timeZone } = event

  return (
    <SymposiumShell event={event}>
      <SymposiumTitle>Submissão de trabalhos</SymposiumTitle>
      <SymposiumSections>
        {event.submission && (
          <CallForPapers
            {...event.submission}
            timeZone={timeZone}
            locale={locale}
          />
        )}
        {event.deadlines && (
          <ImportantDates
            dates={event.deadlines}
            timeZone={timeZone}
            locale={locale}
          />
        )}
        {event.committee && (
          <EventCommittee groups={event.committee} locale={locale} />
        )}
      </SymposiumSections>
    </SymposiumShell>
  )
}

function SymposiumEditions({ event }: PageProps) {
  return (
    <SymposiumShell event={event}>
      <SymposiumTitle>Edições anteriores</SymposiumTitle>
      <SymposiumSections>
        {event.photos && (
          <EventGallery
            title="Fotos"
            photos={event.photos}
            locale={event.locale}
          />
        )}
      </SymposiumSections>
    </SymposiumShell>
  )
}

function SymposiumTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-primary px-5 pt-24 pb-8 text-primary-foreground md:px-10 md:pt-40 md:pb-10">
      <h1 className="max-w-[16ch] event-display text-5xl text-balance md:text-8xl">
        {children}
      </h1>
    </div>
  )
}

export {
  SymposiumEditions,
  SymposiumHome,
  SymposiumSchedule,
  SymposiumSubmission,
}
