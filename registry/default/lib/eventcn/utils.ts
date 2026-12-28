import type {
  EventLocale,
  EventSession,
} from "@/registry/default/lib/eventcn/types"

export function formatTime(iso: string, timeZone: string, locale: EventLocale) {
  return new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone,
  }).format(new Date(iso))
}

export function formatDate(
  iso: string,
  timeZone: string,
  locale: EventLocale,
  options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
  }
) {
  return new Intl.DateTimeFormat(locale, { ...options, timeZone }).format(
    new Date(iso)
  )
}

export function formatDateRange(
  start: string,
  end: string,
  timeZone: string,
  locale: EventLocale
) {
  // ICU versions disagree on the spaces around the dash, which would break
  // hydration, so they are normalized.
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  })
    .formatRange(new Date(start), new Date(end))
    .replace(/\s*–\s*/g, " – ")
}

/** `YYYY-MM-DD` of a date in a time zone. */
export function getDayKey(iso: string, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone,
  }).formatToParts(new Date(iso))
  const get = (type: string) => parts.find((part) => part.type === type)?.value
  return `${get("year")}-${get("month")}-${get("day")}`
}

function byStart(a: EventSession, b: EventSession) {
  return Date.parse(a.start) - Date.parse(b.start)
}

/** Sessions grouped by day in the event's time zone, in order. */
export function groupByDay(sessions: EventSession[], timeZone: string) {
  const days = new Map<string, EventSession[]>()
  for (const session of [...sessions].sort(byStart)) {
    const key = getDayKey(session.start, timeZone)
    days.set(key, [...(days.get(key) ?? []), session])
  }
  return [...days].map(([key, items]) => ({ key, sessions: items }))
}

/** Sessions grouped by the moment they start, in order. */
export function groupByStart(sessions: EventSession[]) {
  const slots = new Map<number, EventSession[]>()
  for (const session of [...sessions].sort(byStart)) {
    const key = Date.parse(session.start)
    slots.set(key, [...(slots.get(key) ?? []), session])
  }
  return [...slots].map(([key, items]) => ({ key, sessions: items }))
}

/** True when two sessions share some time. Back-to-back ones don't. */
export function overlaps(a: EventSession, b: EventSession) {
  return (
    Date.parse(a.start) < Date.parse(b.end) &&
    Date.parse(b.start) < Date.parse(a.end)
  )
}

/** For each session that overlaps another in the list, the ones it hits. */
export function findConflicts(sessions: EventSession[]) {
  const conflicts = new Map<string, EventSession[]>()
  for (const session of sessions) {
    const hits = sessions.filter(
      (other) => other.id !== session.id && overlaps(session, other)
    )
    if (hits.length > 0) conflicts.set(session.id, hits)
  }
  return conflicts
}

/** Lowercase, without accents, so "programacao" finds "Programação". */
export function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
}

export function getInitials(name: string) {
  const words = name.split(/\s+/).filter((word) => /^\p{Lu}/u.test(word))
  const first = words[0] ?? name
  const last = words.length > 1 ? words[words.length - 1] : ""
  return (first.charAt(0) + last.charAt(0)).toUpperCase()
}

export function isExternal(href: string) {
  return /^https?:\/\//.test(href)
}

/** Props for a link: external ones open in a new tab. */
export function getLinkProps(href: string) {
  return isExternal(href)
    ? { href, target: "_blank", rel: "noreferrer" }
    : { href }
}

export type CalendarEntry = {
  id: string
  title: string
  start: string
  end: string
  location?: string
  description?: string
}

function toIcsDate(date: Date) {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "")
}

function escapeIcs(text: string) {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/([,;])/g, "\\$1")
}

/** Folds a line at 75 bytes, as RFC 5545 asks, never inside a character. */
function foldIcs(line: string) {
  const encoder = new TextEncoder()
  const lines: string[] = []
  let current = ""
  let size = 0
  for (const character of line) {
    const bytes = encoder.encode(character).length
    if (size + bytes > 75) {
      lines.push(current)
      current = " "
      size = 1
    }
    current += character
    size += bytes
  }
  lines.push(current)
  return lines.join("\r\n")
}

/** An iCalendar file with the given entries. */
export function createIcs(
  entries: CalendarEntry[],
  calendarName: string,
  now = new Date()
) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//eventcn//eventcn//EN",
    "CALSCALE:GREGORIAN",
    `X-WR-CALNAME:${escapeIcs(calendarName)}`,
    ...entries.flatMap((entry) => [
      "BEGIN:VEVENT",
      `UID:${escapeIcs(entry.id)}@${normalize(calendarName).replace(/[^a-z0-9]+/g, "-")}`,
      `DTSTAMP:${toIcsDate(now)}`,
      `DTSTART:${toIcsDate(new Date(entry.start))}`,
      `DTEND:${toIcsDate(new Date(entry.end))}`,
      `SUMMARY:${escapeIcs(entry.title)}`,
      ...(entry.location ? [`LOCATION:${escapeIcs(entry.location)}`] : []),
      ...(entry.description
        ? [`DESCRIPTION:${escapeIcs(entry.description)}`]
        : []),
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
  ]
  return lines.map(foldIcs).join("\r\n") + "\r\n"
}

export function downloadIcs(filename: string, content: string) {
  const url = URL.createObjectURL(
    new Blob([content], { type: "text/calendar;charset=utf-8" })
  )
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  document.body.append(link)
  link.click()
  link.remove()
  // Safari cancels the download if the URL is revoked right away.
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
