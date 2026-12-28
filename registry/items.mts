export type BlockInfo = { name: string; title: string; description: string }

export const blocks: BlockInfo[] = [
  {
    name: "event-hero",
    title: "Hero",
    description:
      "A poster with the event's name, dates, place and main actions, plus a slot for your own art.",
  },
  {
    name: "event-countdown",
    title: "Countdown",
    description:
      "Time until the event starts, then a live message, then a closing one.",
  },
  {
    name: "event-agenda",
    title: "Agenda",
    description:
      "Days in tabs, parallel sessions, track filters, search, saved sessions with overlap warnings, local time and calendar export.",
  },
  {
    name: "session-detail",
    title: "Session detail",
    description:
      "One session with its time, room, abstract, speakers and links. Works on a page or in a dialog.",
  },
  {
    name: "event-speakers",
    title: "Speakers",
    description:
      "A grid of speakers with photos, or poster tiles with their initials until the photos arrive.",
  },
  {
    name: "event-gallery",
    title: "Gallery",
    description:
      "Photos from past editions, filtered by album, with a full screen viewer for keyboard and touch.",
  },
  {
    name: "call-for-papers",
    title: "Call for papers",
    description:
      "Submission types, topics, templates and a button that goes away when the deadline passes.",
  },
  {
    name: "important-dates",
    title: "Important dates",
    description:
      "Deadlines in order, with the next one marked and extended ones struck through.",
  },
  {
    name: "event-committee",
    title: "Committee",
    description:
      "Organizing, scientific and student committees with roles and affiliations.",
  },
  {
    name: "event-tickets",
    title: "Tickets",
    description:
      "Ticket types with prices, what they include and whether they're on sale.",
  },
  {
    name: "event-venue",
    title: "Venue",
    description:
      "The address, how to get there, accessibility and an optional map.",
  },
  {
    name: "event-sponsors",
    title: "Sponsors",
    description:
      "Sponsors by tier, as logos or names, with a link for new ones.",
  },
  {
    name: "event-faq",
    title: "FAQ",
    description: "Questions and answers that open in place.",
  },
]

export const templates: BlockInfo[] = [
  {
    name: "template-symposium",
    title: "Symposium",
    description:
      "An academic event in Portuguese: four pages with submissions, deadlines, committee and past editions.",
  },
  {
    name: "template-conference",
    title: "Conference",
    description:
      "A two-track conference in English: a home page and a schedule, dark by default.",
  },
]
