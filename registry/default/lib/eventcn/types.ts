export type EventLocale = "en" | "pt-BR"

export type EventLink = {
  label: string
  href: string
}

export type EventImage = {
  src: string
  alt: string
  width: number
  height: number
}

export type EventVenue = {
  name: string
  address: string
  city: string
  mapUrl?: string
  /** Optional map embed. Loaded lazily and only when set. */
  embedUrl?: string
  directions?: { title: string; description: string }[]
  accessibility?: string[]
}

export type EventSpeaker = {
  id: string
  name: string
  role?: string
  organization?: string
  bio?: string
  image?: EventImage
  links?: EventLink[]
}

export type EventTrack = {
  id: string
  name: string
}

export type EventSession = {
  id: string
  title: string
  /** ISO 8601 date with offset, like `2027-05-20T09:00:00-03:00`. */
  start: string
  end: string
  /** Breaks are shown in the agenda but can't be saved or opened. */
  kind?: "session" | "break"
  format?: string
  trackId?: string
  room?: string
  level?: string
  abstract?: string
  speakerIds?: string[]
  links?: EventLink[]
}

export type EventDeadline = {
  id: string
  title: string
  /** ISO 8601 date with offset. */
  date: string
  /** Set it when a deadline was extended: it's shown struck through. */
  previousDate?: string
  description?: string
}

export type EventSubmissionType = {
  title: string
  description: string
  length?: string
}

export type EventCommitteeMember = {
  name: string
  role?: string
  affiliation?: string
  href?: string
}

export type EventCommitteeGroup = {
  title: string
  members: EventCommitteeMember[]
}

export type EventSponsor = {
  name: string
  href?: string
  /** Shown instead of the name, which becomes its accessible label. */
  logo?: React.ReactNode
}

export type EventSponsorTier = {
  title: string
  size?: "lg" | "md" | "sm"
  sponsors: EventSponsor[]
}

export type EventTicket = {
  id: string
  name: string
  description?: string
  /** `0` is shown as free. */
  price: number
  includes?: string[]
  href?: string
  status?: "available" | "soon" | "sold-out"
  note?: string
}

export type EventQuestion = {
  question: string
  answer: string
}

export type EventPhoto = EventImage & {
  id: string
  /** Photos are filtered by album: an edition, a day, a room. */
  album: string
  caption?: string
  credit?: EventLink
}

/** Everything a template needs. Blocks take slices of it as props. */
export type EventConfig = {
  name: string
  description: string
  locale: EventLocale
  timeZone: string
  start: string
  end: string
  /** Prefix for internal links when the site isn't at the domain root. */
  basePath?: string
  venue: EventVenue
  register?: EventLink
  tracks: EventTrack[]
  sessions: EventSession[]
  speakers: EventSpeaker[]
  deadlines?: EventDeadline[]
  submission?: {
    description: string
    href: string
    deadline: string
    topics: string[]
    types: EventSubmissionType[]
    resources?: EventLink[]
  }
  committee?: EventCommitteeGroup[]
  sponsors?: EventSponsorTier[]
  tickets?: { currency: string; items: EventTicket[] }
  questions?: EventQuestion[]
  photos?: EventPhoto[]
  contact?: EventLink
}
