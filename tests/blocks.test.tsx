import { act, render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { renderToString } from "react-dom/server"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { CallForPapers } from "@/registry/default/components/eventcn/call-for-papers"
import { EventAgenda } from "@/registry/default/components/eventcn/event-agenda"
import { EventCountdown } from "@/registry/default/components/eventcn/event-countdown"
import { EventGallery } from "@/registry/default/components/eventcn/event-gallery"
import { EventTickets } from "@/registry/default/components/eventcn/event-tickets"
import { ImportantDates } from "@/registry/default/components/eventcn/important-dates"
import { event as conference } from "@/registry/conference/lib/event.config"
import { event as symposium } from "@/registry/symposium/lib/event.config"

const downloads: Blob[] = []
beforeEach(() => {
  downloads.length = 0
  URL.createObjectURL = (blob) => {
    downloads.push(blob as Blob)
    return "blob:test"
  }
  URL.revokeObjectURL = () => {}
  // jsdom can't navigate, which is what a download link does there.
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {})
})
afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

function renderAgenda() {
  return render(
    <EventAgenda
      name={conference.name}
      sessions={conference.sessions}
      speakers={conference.speakers}
      tracks={conference.tracks}
      timeZone={conference.timeZone}
      storageKey="test"
    />
  )
}
const getTitles = () =>
  screen
    .queryAllByRole("heading", { level: 3 })
    .map((title) => title.textContent)

describe("agenda", () => {
  it("shows the first day and changes days with the keyboard", async () => {
    const user = userEvent.setup()
    renderAgenda()
    expect(getTitles()).toContain("Forms people finish")
    await user.click(screen.getByRole("tab", { name: /Friday/ }))
    await user.keyboard("{ArrowRight}")
    expect(getTitles()).toContain("Accessibility clinic")
    expect(getTitles()).not.toContain("Forms people finish")
  })

  it("filters by track and hides breaks while filtering", async () => {
    const user = userEvent.setup()
    renderAgenda()
    expect(screen.getByText("Lunch by the river")).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Code" }))
    expect(getTitles()).toEqual([
      "Where your sixteen milliseconds go",
      "Workshop: a component library forty teams can change",
    ])
    expect(screen.queryByText("Lunch by the river")).not.toBeInTheDocument()
  })

  it("searches speakers without accents and says how many it found", async () => {
    const user = userEvent.setup()
    renderAgenda()
    await user.type(screen.getByRole("searchbox"), "falcao")
    expect(getTitles()).toEqual(["Drawing letters in the browser"])
    expect(screen.getByRole("status")).toHaveTextContent("2 sessions found")
    expect(
      screen.getByRole("tab", { name: /Saturday.*\(1\)/ })
    ).toBeInTheDocument()
  })

  it("offers a way out when nothing matches", async () => {
    const user = userEvent.setup()
    renderAgenda()
    await user.type(screen.getByRole("searchbox"), "zzz")
    await user.click(screen.getByRole("button", { name: "Clear filters" }))
    expect(getTitles()).toContain("Forms people finish")
  })

  it("saves sessions, warns about overlaps and exports only those", async () => {
    const user = userEvent.setup()
    const { unmount } = renderAgenda()
    const exportSaved = screen.getByRole("button", { name: "Export saved" })
    expect(exportSaved).toBeDisabled()

    await user.click(
      screen.getByRole("button", {
        name: "Save Drawing letters in the browser",
      })
    )
    expect(screen.queryByText(/Overlaps with/)).not.toBeInTheDocument()
    await user.click(
      screen.getByRole("button", {
        name: "Save Where your sixteen milliseconds go",
      })
    )
    expect(screen.getAllByText(/Overlaps with/)).toHaveLength(2)

    await user.click(exportSaved)
    const file = await downloads[0].text()
    expect(file.match(/BEGIN:VEVENT/g)).toHaveLength(2)

    unmount()
    renderAgenda()
    expect(
      screen.getByRole("button", {
        name: "Save Drawing letters in the browser",
      })
    ).toHaveAttribute("aria-pressed", "true")
  })

  it("leaves breaks out of the full export", async () => {
    const user = userEvent.setup()
    renderAgenda()
    await user.click(screen.getByRole("button", { name: "Export all" }))
    const file = await downloads[0].text()
    const count = conference.sessions.filter(
      ({ kind }) => kind !== "break"
    ).length
    expect(file.match(/BEGIN:VEVENT/g)).toHaveLength(count)
  })

  it("switches to the visitor's time zone and marks the other day", async () => {
    const user = userEvent.setup()
    renderAgenda()
    expect(screen.getByText("Times in Europe/Lisbon")).toBeInTheDocument()
    await user.click(screen.getByRole("switch", { name: "Show my local time" }))
    expect(screen.getByText("Times in Asia/Tokyo")).toBeInTheDocument()
    expect(screen.getByText("18:00")).toBeInTheDocument()
    // Dinner at 19:00 in Lisbon is 03:00 on Saturday in Tokyo.
    expect(screen.getByText("03:00").closest("p")).toHaveTextContent(/Sat/)
  })

  it("opens a session and gives focus back", async () => {
    const user = userEvent.setup()
    renderAgenda()
    const title = screen.getByRole("button", { name: "Forms people finish" })
    await user.click(title)
    const dialog = await screen.findByRole("dialog", {
      name: "Forms people finish",
    })
    expect(dialog).toHaveTextContent("Forty rounds of tests")
    await user.click(within(dialog).getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    expect(title).toHaveFocus()
  })
})

describe("gallery", () => {
  const photos = symposium.photos!

  it("filters by album", async () => {
    const user = userEvent.setup()
    render(<EventGallery photos={photos} />)
    await user.click(screen.getByRole("button", { name: "2026" }))
    expect(screen.getAllByRole("button", { name: /^Open photo/ })).toHaveLength(
      photos.filter(({ album }) => album === "2026").length
    )
  })

  it("moves with the keyboard, around the ends, and credits the photo", async () => {
    const user = userEvent.setup()
    render(<EventGallery photos={photos} />)
    await user.click(screen.getAllByRole("button", { name: /^Open photo/ })[0])
    const dialog = await screen.findByRole("dialog")
    expect(within(dialog).getByRole("img")).toHaveAttribute(
      "src",
      photos[0].src
    )
    expect(dialog).toHaveTextContent(photos[0].credit!.label)
    await user.keyboard("{ArrowLeft}")
    expect(within(dialog).getByRole("img")).toHaveAttribute(
      "src",
      photos.at(-1)!.src
    )
    await user.keyboard("{ArrowRight}{ArrowRight}")
    expect(dialog).toHaveTextContent(`2 of ${photos.length}`)
    await user.keyboard("{End}")
    expect(dialog).toHaveTextContent(`${photos.length} of ${photos.length}`)
  })
})

describe("time", () => {
  const start = "2027-10-08T09:00:00+01:00"
  const end = "2027-10-09T18:00:00+01:00"
  const at = (date: string) => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(date))
  }

  it("counts down, then says it's live, then over", () => {
    at("2027-10-07T07:58:59+01:00")
    render(<EventCountdown start={start} end={end} />)
    expect(screen.getByRole("timer")).toHaveTextContent(
      "days01hours01minutes01seconds01"
    )
    act(() => vi.setSystemTime(new Date(start)))
    act(() => vi.advanceTimersByTime(1000))
    expect(screen.getByText("Happening now")).toBeInTheDocument()
    act(() => vi.setSystemTime(new Date(end)))
    act(() => vi.advanceTimersByTime(1000))
    expect(screen.getByText("This event has ended")).toBeInTheDocument()
  })

  it("doesn't put a time in the server's markup", () => {
    expect(
      renderToString(<EventCountdown start={start} end={end} />)
    ).toContain("opacity-0")
  })

  it("closes submissions at the deadline", () => {
    const { deadline } = symposium.submission!
    at("2027-03-01T23:00:00-03:00")
    const props = { ...symposium.submission!, timeZone: symposium.timeZone }
    const { unmount } = render(<CallForPapers {...props} />)
    expect(
      screen.getByRole("link", { name: "Submit your work" })
    ).toBeInTheDocument()
    unmount()
    vi.setSystemTime(new Date(deadline))
    render(<CallForPapers {...props} />)
    expect(
      screen.queryByRole("link", { name: "Submit your work" })
    ).not.toBeInTheDocument()
    expect(
      screen.getByText("Submissions closed on March 1, 2027")
    ).toBeInTheDocument()
  })

  it("marks past dates and the next one", () => {
    at("2027-03-10T12:00:00-03:00")
    render(
      <ImportantDates
        dates={symposium.deadlines!}
        timeZone={symposium.timeZone}
      />
    )
    const states = screen
      .getAllByRole("listitem")
      .map((item) => item.dataset.state)
    expect(states).toEqual(["past", "past", "next", "upcoming", "upcoming"])
  })
})

describe("tickets", () => {
  it("shows free, prices and states in Portuguese", () => {
    render(
      <EventTickets
        tickets={symposium.tickets!.items}
        currency="BRL"
        locale="pt-BR"
      />
    )
    expect(screen.getByText("Gratuito")).toBeInTheDocument()
    expect(screen.getByText(/R\$\s80/)).toBeInTheDocument()
    expect(screen.getByText("Abre em breve")).toBeInTheDocument()
    expect(
      screen.getAllByRole("link", { name: /Fazer inscrição/ })
    ).toHaveLength(2)
  })
})
