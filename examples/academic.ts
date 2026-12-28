import type {
  EventCommitteeGroup,
  EventDeadline,
  EventSubmissionType,
} from "@/registry/default/lib/eventcn/types"

const deadlines: EventDeadline[] = [
  { id: "open", title: "Submissions open", date: "2026-12-01T00:00:00-03:00" },
  {
    id: "submission",
    title: "Paper submission",
    date: "2027-03-01T23:59:00-03:00",
    previousDate: "2027-02-15T23:59:00-03:00",
    description: "Full papers, extended abstracts and workshops.",
  },
  {
    id: "notification",
    title: "Notification",
    date: "2027-04-05T18:00:00-03:00",
    description: "Every author gets the reviews by email.",
  },
  {
    id: "camera-ready",
    title: "Camera-ready version",
    date: "2027-04-23T23:59:00-03:00",
  },
]

const types: EventSubmissionType[] = [
  {
    title: "Full paper",
    description: "Finished research, with results.",
    length: "8 to 12 pages, 20 minutes on stage",
  },
  {
    title: "Extended abstract",
    description: "Work in progress, shown as a poster.",
    length: "3 to 5 pages",
  },
  {
    title: "Workshop",
    description: "A hands-on session for up to 30 people.",
    length: "1 page proposal, 2 or 3 hours",
  },
]

const committee: EventCommitteeGroup[] = [
  {
    title: "General chairs",
    members: [
      { name: "Helena Prado", affiliation: "Estuary University" },
      { name: "Rui Cardoso", affiliation: "Guamá Technical School" },
    ],
  },
  {
    title: "Scientific committee",
    members: [
      {
        name: "Lúcia Tavares",
        role: "Chair",
        affiliation: "Estuary University",
      },
      { name: "Benedito Lemos", affiliation: "Várzea Institute" },
      { name: "Sofia Amaral", affiliation: "University of the Delta" },
      { name: "Tomé Figueira", affiliation: "University of the Delta" },
    ],
  },
]

/** The symposium's academic parts, in English for the docs. */
export const academic = {
  deadlines,
  committee,
  submission: {
    description:
      "Finished research, work in progress and teaching reports. Reviews are double-blind.",
    href: "https://example.com/submit",
    deadline: "2027-03-01T23:59:00-03:00",
    types,
    topics: [
      "Artificial intelligence and data",
      "Embedded systems and robotics",
      "Networks in remote areas",
      "Computing education",
      "Human-computer interaction",
      "Accessibility",
    ],
    resources: [
      { label: "LaTeX template", href: "https://example.com/latex" },
      {
        label: "Submission guidelines",
        href: "https://example.com/guidelines",
      },
    ],
  },
  photos: {
    posteres: "A crowded poster session seen from above",
    sala: "A wooden lectern and desks in an empty classroom",
    quadro: "Silhouette of a person typing in front of a whiteboard",
    teatro: "A sloped lecture theatre with people sitting",
    plateia: "People in blue seats waiting for a talk",
    mesa: "A person with glasses talking in front of a laptop",
    "teatro-2": "A lecture theatre seen from the top during a talk",
    palco: "A large auditorium seen from the stage",
  } as Record<string, string>,
}
