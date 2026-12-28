import type { EventConfig } from "@/registry/default/lib/eventcn/types"

/** Everything on the site comes from here. This event is made up: replace it. */
export const event: EventConfig = {
  name: "Overlap 2027",
  description:
    "Two days for people who design and build interfaces, in two tracks that share the same coffee.",
  locale: "en",
  timeZone: "Europe/Lisbon",
  start: "2027-10-08T09:00:00+01:00",
  end: "2027-10-09T18:00:00+01:00",
  basePath: "",
  register: { label: "Tickets", href: "https://example.com/tickets" },
  contact: { label: "hi@overlap.example", href: "mailto:hi@overlap.example" },
  venue: {
    name: "Warehouse Seven",
    address: "Dock Street 7, by the river",
    city: "Lisbon, Portugal",
    mapUrl: "https://www.openstreetmap.org/#map=15/38.7050/-9.1600",
    directions: [
      {
        title: "Tram",
        description: "Get off at the docks. The entrance is the green door.",
      },
      {
        title: "Train",
        description: "Ten minutes on foot from the riverside station.",
      },
      {
        title: "Bike",
        description: "Covered racks inside the gate, open until midnight.",
      },
    ],
    accessibility: [
      "Step-free entrance and lifts",
      "Live captions on both stages",
      "Reserved seats near every exit",
    ],
  },
  tracks: [
    { id: "design", name: "Design" },
    { id: "code", name: "Code" },
  ],
  speakers: [
    {
      id: "ana",
      name: "Ana Falcão",
      role: "Design engineer",
      organization: "Studio Norte",
      bio: "Ana builds type tools and collects bad kerning.",
    },
    {
      id: "kofi",
      name: "Kofi Mensah",
      role: "Staff engineer",
      organization: "Lantern",
      bio: "Kofi works on rendering and writes about frame budgets.",
    },
    {
      id: "ingrid",
      name: "Ingrid Solheim",
      role: "Accessibility lead",
      organization: "Fjord Bank",
      bio: "Ingrid tests with real customers every week.",
    },
    {
      id: "mateo",
      name: "Mateo Rivas",
      role: "Creative developer",
      organization: "Independent",
      bio: "Mateo makes maps that move.",
    },
    {
      id: "yuki",
      name: "Yuki Arai",
      role: "Product designer",
      organization: "Paperboat",
      bio: "Yuki designs forms people finish.",
    },
    {
      id: "noor",
      name: "Noor Haddad",
      role: "Engineer",
      organization: "Openfield",
      bio: "Noor maintains a component library used by forty teams.",
    },
    {
      id: "tom",
      name: "Tom Adeyemi",
      role: "Browser engineer",
      organization: "Lantern",
      bio: "Tom implements CSS specs, then files bugs against them.",
    },
    {
      id: "lena",
      name: "Lena Vogt",
      role: "Researcher",
      organization: "Institute for Slow Software",
      bio: "Lena studies what happens to interfaces after ten years.",
    },
  ],
  sessions: [
    {
      id: "doors-1",
      title: "Doors open, coffee",
      kind: "break",
      start: "2027-10-08T09:00:00+01:00",
      end: "2027-10-08T10:00:00+01:00",
    },
    {
      id: "ten-years",
      title: "What an interface looks like after ten years",
      start: "2027-10-08T10:00:00+01:00",
      end: "2027-10-08T10:45:00+01:00",
      format: "Keynote",
      room: "River stage",
      speakerIds: ["lena"],
      abstract:
        "Lena followed nine products for a decade. This talk is about the parts that stayed, the parts that were rebuilt three times, and how to tell them apart early.",
    },
    {
      id: "type-tools",
      title: "Drawing letters in the browser",
      start: "2027-10-08T11:15:00+01:00",
      end: "2027-10-08T12:00:00+01:00",
      format: "Talk",
      trackId: "design",
      room: "River stage",
      speakerIds: ["ana"],
      abstract:
        "How a small team built a type editor on canvas, and what they gave back to native inputs.",
    },
    {
      id: "frames",
      title: "Where your sixteen milliseconds go",
      start: "2027-10-08T11:15:00+01:00",
      end: "2027-10-08T12:00:00+01:00",
      format: "Talk",
      trackId: "code",
      room: "Yard stage",
      speakerIds: ["kofi"],
      abstract:
        "A frame, step by step, on a cheap phone. You will leave able to read a performance trace.",
    },
    {
      id: "lunch-1",
      title: "Lunch by the river",
      kind: "break",
      start: "2027-10-08T12:00:00+01:00",
      end: "2027-10-08T13:30:00+01:00",
    },
    {
      id: "forms",
      title: "Forms people finish",
      start: "2027-10-08T13:30:00+01:00",
      end: "2027-10-08T14:15:00+01:00",
      format: "Talk",
      trackId: "design",
      room: "River stage",
      speakerIds: ["yuki"],
      abstract: "Forty rounds of tests on one tax form, with the numbers.",
    },
    {
      id: "library",
      title: "Workshop: a component library forty teams can change",
      start: "2027-10-08T13:30:00+01:00",
      end: "2027-10-08T16:00:00+01:00",
      format: "Workshop",
      trackId: "code",
      room: "Loft",
      level: "Intermediate",
      speakerIds: ["noor"],
      abstract:
        "Bring a laptop. We fork, extend and upgrade the same library until something breaks, then fix how we share it.",
    },
    {
      id: "captions",
      title: "Captions are part of the design",
      start: "2027-10-08T14:45:00+01:00",
      end: "2027-10-08T15:30:00+01:00",
      format: "Talk",
      trackId: "design",
      room: "River stage",
      speakerIds: ["ingrid"],
      abstract:
        "Size, contrast, timing and tone, tested with people who depend on them.",
    },
    {
      id: "party",
      title: "Dinner in the yard",
      kind: "break",
      start: "2027-10-08T19:00:00+01:00",
      end: "2027-10-08T22:00:00+01:00",
    },
    {
      id: "css",
      title: "I implemented your favorite CSS feature",
      start: "2027-10-09T10:00:00+01:00",
      end: "2027-10-09T10:45:00+01:00",
      format: "Talk",
      trackId: "code",
      room: "River stage",
      speakerIds: ["tom"],
      abstract:
        "From a sentence in a spec to three browsers agreeing, with the arguments in between.",
    },
    {
      id: "maps",
      title: "Maps that move without getting lost",
      start: "2027-10-09T11:15:00+01:00",
      end: "2027-10-09T12:00:00+01:00",
      format: "Talk",
      trackId: "design",
      room: "River stage",
      speakerIds: ["mateo"],
      abstract: "Motion that explains distance, and when to turn it off.",
    },
    {
      id: "clinic",
      title: "Accessibility clinic",
      start: "2027-10-09T11:15:00+01:00",
      end: "2027-10-09T12:45:00+01:00",
      format: "Clinic",
      trackId: "code",
      room: "Loft",
      speakerIds: ["ingrid", "noor"],
      abstract:
        "Bring a screen from your product. We test it together with a keyboard and a screen reader.",
    },
    {
      id: "lunch-2",
      title: "Lunch by the river",
      kind: "break",
      start: "2027-10-09T12:45:00+01:00",
      end: "2027-10-09T14:00:00+01:00",
    },
    {
      id: "panel",
      title: "Who draws the interface now?",
      start: "2027-10-09T14:00:00+01:00",
      end: "2027-10-09T15:00:00+01:00",
      format: "Panel",
      room: "River stage",
      speakerIds: ["ana", "lena", "kofi"],
      abstract:
        "Designers, engineers and agents all change the same files. Three people disagree about it on stage.",
    },
  ],
  tickets: {
    currency: "EUR",
    items: [
      {
        id: "student",
        name: "Student",
        price: 60,
        description: "Both days, with a valid student card.",
        includes: ["Talks on both stages", "Lunch and coffee"],
        href: "https://example.com/tickets/student",
      },
      {
        id: "standard",
        name: "Standard",
        price: 240,
        description: "Both days, workshops and the dinner.",
        includes: [
          "Talks on both stages",
          "Workshops and clinic",
          "Lunch, coffee and Friday dinner",
        ],
        href: "https://example.com/tickets/standard",
        note: "Groups of five pay for four.",
      },
      {
        id: "early",
        name: "Early bird",
        price: 170,
        description: "The standard ticket for whoever bought first.",
        status: "sold-out",
      },
    ],
  },
  sponsors: [
    {
      title: "Hosts",
      size: "lg",
      sponsors: [
        { name: "Lantern", href: "https://example.com" },
        { name: "Paperboat", href: "https://example.com" },
      ],
    },
    {
      title: "Partners",
      size: "md",
      sponsors: [
        { name: "Openfield" },
        { name: "Studio Norte" },
        { name: "Fjord Bank" },
      ],
    },
  ],
  questions: [
    {
      question: "Will the talks be recorded?",
      answer:
        "Yes. Both stages are recorded and published with captions within a month. Workshops and the clinic aren't.",
    },
    {
      question: "Can I transfer my ticket?",
      answer:
        "Until 1 October, to anyone, for free. Write to us with the new name.",
    },
    {
      question: "Is there a code of conduct?",
      answer:
        "Yes, and it applies to the dinner too. There is a trained person at the info desk all day.",
    },
    {
      question: "What language are the talks in?",
      answer: "English, with live captions on both stages.",
    },
  ],
}
