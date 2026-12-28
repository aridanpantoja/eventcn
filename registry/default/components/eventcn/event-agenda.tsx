"use client"

import * as React from "react"
import {
  BookmarkIcon,
  CalendarPlusIcon,
  SearchIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react"

import { EventSection } from "@/registry/default/components/eventcn/event-section"
import { SessionDetail } from "@/registry/default/components/eventcn/session-detail"
import { useNow } from "@/registry/default/hooks/eventcn/use-now"
import { useSavedSessions } from "@/registry/default/hooks/eventcn/use-saved-sessions"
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
  createIcs,
  downloadIcs,
  findConflicts,
  formatDate,
  formatTime,
  getDayKey,
  groupByDay,
  groupByStart,
  normalize,
} from "@/registry/default/lib/eventcn/utils"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const pressedStyles =
  "aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:hover:bg-primary/85"

function EventAgenda({
  name,
  sessions,
  speakers = [],
  tracks = [],
  timeZone,
  storageKey,
  locale = "en",
  labels: labelOverrides,
  title,
  description,
  defaultDay,
  ...props
}: Omit<React.ComponentProps<typeof EventSection>, "children" | "layout"> & {
  /** Names the exported calendar. */
  name: string
  sessions: EventSession[]
  speakers?: EventSpeaker[]
  tracks?: EventTrack[]
  /** The event's time zone, like `America/Belem`. Days follow it. */
  timeZone: string
  /** Where saved sessions are kept. Change it for each edition. */
  storageKey: string
  /** `YYYY-MM-DD`. The first day by default. */
  defaultDay?: string
  locale?: EventLocale
  labels?: Partial<EventLabels>
}) {
  const labels = getLabels(locale, labelOverrides)
  const { saved, toggle } = useSavedSessions(storageKey)
  const [query, setQuery] = React.useState("")
  const [activeTracks, setActiveTracks] = React.useState<string[]>([])
  const [onlySaved, setOnlySaved] = React.useState(false)
  const [useLocalTime, setUseLocalTime] = React.useState(false)
  const [openId, setOpenId] = React.useState<string | null>(null)
  const searchId = React.useId()
  const switchId = React.useId()

  // The visitor's zone is only known in the browser.
  const isClient = useNow(60_000) !== null
  const localZone = isClient
    ? Intl.DateTimeFormat().resolvedOptions().timeZone
    : timeZone
  const shownZone = useLocalTime ? localZone : timeZone

  const days = React.useMemo(
    () => groupByDay(sessions, timeZone),
    [sessions, timeZone]
  )
  const speakerById = React.useMemo(
    () => new Map(speakers.map((speaker) => [speaker.id, speaker])),
    [speakers]
  )
  const savedSessions = sessions.filter((session) => saved.includes(session.id))
  const conflicts = findConflicts(savedSessions)
  const isFiltering =
    query.trim() !== "" || activeTracks.length > 0 || onlySaved
  const openSession = sessions.find((session) => session.id === openId)

  // The title stays in the dialog while it animates out.
  const [lastOpened, setLastOpened] = React.useState(openSession)
  if (openSession && openSession !== lastOpened) setLastOpened(openSession)

  function matches(session: EventSession) {
    if (session.kind === "break") return !isFiltering
    if (onlySaved && !saved.includes(session.id)) return false
    if (
      activeTracks.length > 0 &&
      !(session.trackId && activeTracks.includes(session.trackId))
    ) {
      return false
    }
    const text = normalize(
      [
        session.title,
        session.room,
        session.format,
        ...(session.speakerIds ?? []).map((id) => speakerById.get(id)?.name),
      ].join(" ")
    )
    return normalize(query)
      .split(/\s+/)
      .every((word) => text.includes(word))
  }

  const visibleDays = days.map((day) => ({
    ...day,
    sessions: day.sessions.filter(matches),
  }))
  const resultCount = visibleDays.reduce(
    (total, day) => total + day.sessions.length,
    0
  )

  function clearFilters() {
    setQuery("")
    setActiveTracks([])
    setOnlySaved(false)
  }

  function exportSessions(items: EventSession[]) {
    const entries = items
      .filter((session) => session.kind !== "break")
      .map((session) => ({
        id: session.id,
        title: session.title,
        start: session.start,
        end: session.end,
        location: session.room,
        description: session.abstract,
      }))
    const filename = normalize(name).replace(/[^a-z0-9]+/g, "-")
    downloadIcs(`${filename}.ics`, createIcs(entries, name))
  }

  return (
    <EventSection
      data-slot="event-agenda"
      title={title ?? labels.schedule}
      description={description}
      {...props}
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 @3xl:flex-row @3xl:items-center">
          <div className="relative @3xl:w-96">
            <SearchIcon
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <label htmlFor={searchId} className="sr-only">
              {labels.searchSessions}
            </label>
            <Input
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`${labels.searchSessions}…`}
              className="h-11 pl-9 text-base md:text-base"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {tracks.length > 1 && (
              <ToggleGroup
                multiple
                aria-label={labels.tracks}
                value={activeTracks}
                onValueChange={(value) => setActiveTracks(value)}
                variant="outline"
                className="w-auto flex-wrap"
              >
                {tracks.map((track) => (
                  <ToggleGroupItem
                    key={track.id}
                    value={track.id}
                    className={cn("h-11 px-4 text-base", pressedStyles)}
                  >
                    {track.name}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            )}
            <Toggle
              variant="outline"
              pressed={onlySaved}
              onPressedChange={(pressed) => setOnlySaved(pressed === true)}
              className={cn("h-11 px-4 text-base", pressedStyles)}
            >
              <BookmarkIcon
                aria-hidden="true"
                className={cn(onlySaved && "fill-current")}
              />
              {labels.saved}
              <span className="tabular-nums">{savedSessions.length}</span>
            </Toggle>
          </div>
        </div>

        <p role="status" className="sr-only">
          {isFiltering ? labels.resultCount(resultCount) : ""}
        </p>

        <Tabs defaultValue={defaultDay ?? days[0]?.key} className="gap-0">
          <div className="flex flex-col gap-3 border-b @3xl:flex-row @3xl:items-end @3xl:justify-between">
            <TabsList
              variant="line"
              aria-label={labels.eventDays}
              className="max-w-full justify-start gap-6 overflow-x-auto p-0 group-data-horizontal/tabs:h-14"
            >
              {visibleDays.map((day) => (
                <TabsTrigger
                  key={day.key}
                  value={day.key}
                  className="h-14 flex-none rounded-none px-0 text-lg font-medium text-muted-foreground after:bg-primary group-data-horizontal/tabs:after:bottom-0"
                >
                  {formatDate(`${day.key}T12:00:00Z`, "UTC", locale, {
                    weekday: "long",
                    day: "numeric",
                    month: "short",
                  })}
                  {isFiltering && (
                    <span className="tabular-nums">
                      ({day.sessions.length})
                    </span>
                  )}
                </TabsTrigger>
              ))}
            </TabsList>
            <div className="flex min-h-11 items-center gap-3 pb-3 text-base">
              <Switch
                id={switchId}
                checked={useLocalTime}
                onCheckedChange={(checked) => setUseLocalTime(checked)}
              />
              <label htmlFor={switchId}>{labels.localTime}</label>
            </div>
          </div>

          {visibleDays.map((day) => (
            <TabsContent key={day.key} value={day.key} className="text-base">
              {day.sessions.length === 0 ? (
                <div className="flex flex-col items-start gap-4 py-16">
                  <p className="text-lg">{labels.noSessions}</p>
                  <Button
                    variant="outline"
                    onClick={clearFilters}
                    className="h-11 px-4 text-base"
                  >
                    {labels.clearFilters}
                  </Button>
                </div>
              ) : (
                <ol className="flex flex-col">
                  {groupByStart(day.sessions).map((slot) => {
                    const start = slot.sessions[0].start
                    const isOtherDay = getDayKey(start, shownZone) !== day.key
                    return (
                      <li
                        key={slot.key}
                        className="grid gap-x-8 gap-y-2 border-b py-6 @2xl:grid-cols-[7rem_minmax(0,1fr)]"
                      >
                        <p className="event-display text-3xl tabular-nums">
                          <time dateTime={start}>
                            {formatTime(start, shownZone, locale)}
                          </time>
                          {isOtherDay && (
                            <span className="block font-sans text-sm font-normal tracking-normal text-muted-foreground normal-case">
                              {formatDate(start, shownZone, locale, {
                                weekday: "short",
                                day: "numeric",
                              })}
                            </span>
                          )}
                        </p>
                        <ul className="grid gap-x-10 gap-y-8 @4xl:auto-cols-fr @4xl:grid-flow-col">
                          {slot.sessions.map((session) =>
                            session.kind === "break" ? (
                              <li
                                key={session.id}
                                className="self-center text-lg text-muted-foreground"
                              >
                                {session.title}
                              </li>
                            ) : (
                              <AgendaSession
                                key={session.id}
                                session={session}
                                track={tracks.find(
                                  (track) => track.id === session.trackId
                                )}
                                people={(session.speakerIds ?? []).flatMap(
                                  (id) => speakerById.get(id)?.name ?? []
                                )}
                                endTime={formatTime(
                                  session.end,
                                  shownZone,
                                  locale
                                )}
                                isSaved={saved.includes(session.id)}
                                conflicts={conflicts.get(session.id)}
                                labels={labels}
                                onOpen={() => setOpenId(session.id)}
                                onToggle={() => toggle(session.id)}
                              />
                            )
                          )}
                        </ul>
                      </li>
                    )
                  })}
                </ol>
              )}
            </TabsContent>
          ))}
        </Tabs>

        <div className="flex flex-col gap-3 @3xl:flex-row @3xl:items-center @3xl:justify-between">
          <p className="text-muted-foreground">
            {labels.timesIn(shownZone.replace(/_/g, " "))}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              disabled={savedSessions.length === 0}
              onClick={() => exportSessions(savedSessions)}
              className="h-11 px-4 text-base"
            >
              <CalendarPlusIcon aria-hidden="true" />
              {labels.exportSaved}
            </Button>
            <Button
              variant="outline"
              onClick={() => exportSessions(sessions)}
              className="h-11 px-4 text-base"
            >
              {labels.exportAll}
            </Button>
          </div>
        </div>
      </div>

      <Dialog
        open={openSession !== undefined}
        onOpenChange={(open) => {
          if (!open) setOpenId(null)
        }}
      >
        <DialogContent
          showCloseButton={false}
          className="max-h-[calc(100svh-2rem)] overflow-y-auto p-6 text-base sm:max-w-2xl sm:p-10"
        >
          {lastOpened && (
            <SessionDetail
              session={lastOpened}
              speakers={speakers}
              tracks={tracks}
              timeZone={shownZone}
              locale={locale}
              labels={labelOverrides}
              renderTitle={(text, className) => (
                <DialogTitle className={cn(className, "pr-12")}>
                  {text}
                </DialogTitle>
              )}
            >
              <Button
                onClick={() => exportSessions([lastOpened])}
                className="h-11 self-start px-4 text-base"
              >
                <CalendarPlusIcon aria-hidden="true" />
                {labels.addToCalendar}
              </Button>
            </SessionDetail>
          )}
          <DialogClose
            render={
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-3 right-3 size-11"
              />
            }
          >
            <XIcon aria-hidden="true" />
            <span className="sr-only">{labels.close}</span>
          </DialogClose>
        </DialogContent>
      </Dialog>
    </EventSection>
  )
}

function AgendaSession({
  session,
  track,
  people,
  endTime,
  isSaved,
  conflicts,
  labels,
  onOpen,
  onToggle,
}: {
  session: EventSession
  track?: EventTrack
  people: string[]
  endTime: string
  isSaved: boolean
  conflicts?: EventSession[]
  labels: EventLabels
  onOpen: () => void
  onToggle: () => void
}) {
  return (
    <li
      data-slot="agenda-session"
      data-saved={isSaved || undefined}
      className="flex items-start justify-between gap-4"
    >
      <div className="flex min-w-0 flex-col gap-1">
        <h3 className="text-xl leading-snug font-semibold text-pretty">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={onOpen}
            className="cursor-pointer rounded-sm py-0.5 text-left underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {session.title}
          </button>
        </h3>
        {people.length > 0 && <p>{people.join(", ")}</p>}
        <p className="text-muted-foreground tabular-nums">
          {[labels.until(endTime), session.room, track?.name]
            .filter(Boolean)
            .join(", ")}
        </p>
        {conflicts && (
          <p className="mt-1 flex items-start gap-2 text-destructive">
            <TriangleAlertIcon
              aria-hidden="true"
              className="mt-1 size-4 shrink-0"
            />
            {labels.overlapsWith(
              conflicts.map((conflict) => conflict.title).join(", ")
            )}
          </p>
        )}
      </div>
      <Toggle
        pressed={isSaved}
        onPressedChange={onToggle}
        aria-label={labels.saveSession(session.title)}
        className={cn("size-11 shrink-0", pressedStyles)}
      >
        <BookmarkIcon
          aria-hidden="true"
          className={cn("size-5", isSaved && "fill-current")}
        />
      </Toggle>
    </li>
  )
}

export { EventAgenda }
