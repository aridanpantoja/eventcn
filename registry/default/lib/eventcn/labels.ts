import type { EventLocale } from "@/registry/default/lib/eventcn/types"

const en = {
  // Shared
  close: "Close",
  opensInNewTab: "opens in a new tab",
  // Countdown
  countdown: "Time until the event starts",
  days: "days",
  hours: "hours",
  minutes: "minutes",
  seconds: "seconds",
  happeningNow: "Happening now",
  eventEnded: "This event has ended",
  // Agenda
  schedule: "Schedule",
  eventDays: "Event days",
  tracks: "Tracks",
  searchSessions: "Search sessions, speakers or rooms",
  saved: "Saved",
  save: "Save",
  saveSession: (title: string) => `Save ${title}`,
  localTime: "Show my local time",
  timesIn: (zone: string) => `Times in ${zone}`,
  exportSaved: "Export saved",
  exportAll: "Export all",
  until: (time: string) => `Until ${time}`,
  addToCalendar: "Add to calendar",
  overlapsWith: (titles: string) => `Overlaps with ${titles}`,
  noSessions: "No sessions match on this day.",
  clearFilters: "Clear filters",
  resultCount: (count: number) =>
    `${count} ${count === 1 ? "session" : "sessions"} found`,
  // Speakers
  speakers: "Speakers",
  // Submissions
  callForPapers: "Call for papers",
  topics: "Topics",
  submissionTypes: "What you can submit",
  resources: "Templates and guidelines",
  submit: "Submit your work",
  submissionsOpenUntil: (date: string) => `Submissions open until ${date}`,
  submissionsClosed: (date: string) => `Submissions closed on ${date}`,
  // Dates
  importantDates: "Important dates",
  nextDeadline: "Next",
  passed: "Passed",
  extendedFrom: "Extended from",
  // Committee
  committee: "Committee",
  // Sponsors
  sponsors: "Sponsors",
  // Venue
  venue: "Venue",
  openMap: "Open in maps",
  map: "Map",
  gettingThere: "Getting there",
  accessibility: "Accessibility",
  // Tickets
  tickets: "Tickets",
  free: "Free",
  getTicket: "Get ticket",
  soldOut: "Sold out",
  comingSoon: "Not on sale yet",
  // FAQ
  questions: "Questions",
  // Gallery
  gallery: "Past editions",
  albums: "Albums",
  all: "All",
  openPhoto: (alt: string) => `Open photo: ${alt}`,
  previousPhoto: "Previous photo",
  nextPhoto: "Next photo",
  photoCount: (current: number, total: number) => `${current} of ${total}`,
  photoBy: "Photo by",
}

export type EventLabels = typeof en

const ptBR: EventLabels = {
  close: "Fechar",
  opensInNewTab: "abre em nova aba",
  countdown: "Tempo até o início do evento",
  days: "dias",
  hours: "horas",
  minutes: "minutos",
  seconds: "segundos",
  happeningNow: "Acontecendo agora",
  eventEnded: "Este evento já terminou",
  schedule: "Programação",
  eventDays: "Dias do evento",
  tracks: "Trilhas",
  searchSessions: "Buscar atividade, pessoa ou sala",
  saved: "Salvas",
  save: "Salvar",
  saveSession: (title) => `Salvar ${title}`,
  localTime: "Ver no meu horário local",
  timesIn: (zone) => `Horários em ${zone}`,
  exportSaved: "Exportar salvas",
  exportAll: "Exportar tudo",
  until: (time) => `Até ${time}`,
  addToCalendar: "Adicionar à agenda",
  overlapsWith: (titles) => `Conflita com ${titles}`,
  noSessions: "Nenhuma atividade encontrada neste dia.",
  clearFilters: "Limpar filtros",
  resultCount: (count) =>
    `${count} ${count === 1 ? "atividade encontrada" : "atividades encontradas"}`,
  speakers: "Palestrantes",
  callForPapers: "Chamada de trabalhos",
  topics: "Temas",
  submissionTypes: "O que enviar",
  resources: "Modelos e normas",
  submit: "Enviar trabalho",
  submissionsOpenUntil: (date) => `Submissões abertas até ${date}`,
  submissionsClosed: (date) => `Submissões encerradas em ${date}`,
  importantDates: "Datas importantes",
  nextDeadline: "Próxima",
  passed: "Encerrada",
  extendedFrom: "Prorrogada de",
  committee: "Comissão",
  sponsors: "Apoio",
  venue: "Local",
  openMap: "Abrir no mapa",
  map: "Mapa",
  gettingThere: "Como chegar",
  accessibility: "Acessibilidade",
  tickets: "Inscrição",
  free: "Gratuito",
  getTicket: "Fazer inscrição",
  soldOut: "Esgotado",
  comingSoon: "Abre em breve",
  questions: "Dúvidas",
  gallery: "Edições anteriores",
  albums: "Álbuns",
  all: "Todas",
  openPhoto: (alt) => `Abrir foto: ${alt}`,
  previousPhoto: "Foto anterior",
  nextPhoto: "Próxima foto",
  photoCount: (current, total) => `${current} de ${total}`,
  photoBy: "Foto de",
}

const labels: Record<EventLocale, EventLabels> = { en, "pt-BR": ptBR }

/** Labels for a locale, with any of them replaced by `overrides`. */
export function getLabels(
  locale: EventLocale = "en",
  overrides?: Partial<EventLabels>
): EventLabels {
  return { ...labels[locale], ...overrides }
}
