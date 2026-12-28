import { CallForPapers } from "@/components/eventcn/call-for-papers"
import { EventAgenda } from "@/components/eventcn/event-agenda"
import { EventCommittee } from "@/components/eventcn/event-committee"
import { EventCountdown } from "@/components/eventcn/event-countdown"
import { EventFaq } from "@/components/eventcn/event-faq"
import { EventGallery } from "@/components/eventcn/event-gallery"
import { EventHero } from "@/components/eventcn/event-hero"
import { EventSpeakers } from "@/components/eventcn/event-speakers"
import { EventSponsors } from "@/components/eventcn/event-sponsors"
import { EventTickets } from "@/components/eventcn/event-tickets"
import { EventVenue } from "@/components/eventcn/event-venue"
import { ImportantDates } from "@/components/eventcn/important-dates"
import { SessionDetail } from "@/components/eventcn/session-detail"
import { event } from "@/event.config"

export default function App() {
  const { locale, timeZone, start, end } = event
  return (
    <main className="flex flex-col gap-20 p-6">
      <EventHero
        title={event.name}
        start={start}
        end={end}
        timeZone={timeZone}
        locale={locale}
      />
      <EventCountdown start={start} end={end} locale={locale} />
      <EventAgenda
        name={event.name}
        sessions={event.sessions}
        speakers={event.speakers}
        tracks={event.tracks}
        timeZone={timeZone}
        storageKey="test"
        locale={locale}
      />
      <SessionDetail
        session={event.sessions[1]}
        speakers={event.speakers}
        timeZone={timeZone}
        locale={locale}
      />
      <EventSpeakers speakers={event.speakers} locale={locale} />
      <EventGallery photos={event.photos!} locale={locale} />
      <CallForPapers
        {...event.submission!}
        timeZone={timeZone}
        locale={locale}
      />
      <ImportantDates
        dates={event.deadlines!}
        timeZone={timeZone}
        locale={locale}
      />
      <EventCommittee groups={event.committee!} locale={locale} />
      <EventTickets
        tickets={event.tickets!.items}
        currency="BRL"
        locale={locale}
      />
      <EventVenue venue={event.venue} locale={locale} />
      <EventSponsors tiers={event.sponsors!} locale={locale} />
      <EventFaq questions={event.questions!} locale={locale} />
    </main>
  )
}
