import { describe, expect, it } from "vitest"

import type { EventSession } from "@/registry/default/lib/eventcn/types"
import {
  createIcs,
  findConflicts,
  formatDateRange,
  formatTime,
  getDayKey,
  getInitials,
  groupByDay,
  groupByStart,
  normalize,
  overlaps,
} from "@/registry/default/lib/eventcn/utils"

function session(id: string, start: string, end: string): EventSession {
  return {
    id,
    title: id,
    start: `2027-05-19T${start}:00-03:00`,
    end: `2027-05-19T${end}:00-03:00`,
  }
}

describe("dates", () => {
  it("formats times in the event's zone, not the computer's", () => {
    expect(
      formatTime("2027-05-19T09:00:00-03:00", "America/Belem", "pt-BR")
    ).toBe("09:00")
    expect(formatTime("2027-05-19T00:00:00-03:00", "America/Belem", "en")).toBe(
      "00:00"
    )
  })

  it("finds the day in a zone", () => {
    const late = "2027-05-19T22:00:00-03:00"
    expect(getDayKey(late, "America/Belem")).toBe("2027-05-19")
    expect(getDayKey(late, "Europe/Lisbon")).toBe("2027-05-20")
  })

  it("writes a range in each language", () => {
    const range = [
      "2027-05-19T08:30:00-03:00",
      "2027-05-21T18:00:00-03:00",
      "America/Belem",
    ] as const
    expect(formatDateRange(...range, "en")).toBe("May 19 – 21, 2027")
    expect(formatDateRange(...range, "pt-BR")).toBe("19 – 21 de maio de 2027")
  })
})

describe("groups", () => {
  it("sorts sessions into days and start times", () => {
    const b = session("b", "11:00", "12:00")
    const a = session("a", "09:00", "10:00")
    const c = session("c", "11:00", "11:30")
    const [day] = groupByDay([b, a, c], "America/Belem")
    expect(day.key).toBe("2027-05-19")
    expect(
      groupByStart(day.sessions).map((slot) =>
        slot.sessions.map(({ id }) => id)
      )
    ).toEqual([["a"], ["b", "c"]])
  })
})

describe("conflicts", () => {
  const morning = session("morning", "09:00", "10:30")
  const middle = session("middle", "10:00", "11:00")
  const late = session("late", "11:00", "12:00")

  it("ignores back-to-back sessions", () => {
    expect(overlaps(morning, middle)).toBe(true)
    expect(overlaps(middle, late)).toBe(false)
  })

  it("lists both sides", () => {
    const conflicts = findConflicts([morning, middle, late])
    expect([...conflicts.keys()]).toEqual(["morning", "middle"])
    expect(conflicts.get("middle")).toEqual([morning])
  })
})

describe("text", () => {
  it("drops accents and case", () => {
    expect(normalize("Programação")).toBe("programacao")
  })

  it("takes the first and last initials", () => {
    expect(getInitials("Lúcia Tavares")).toBe("LT")
    expect(getInitials("João da Silva")).toBe("JS")
    expect(getInitials("Cher")).toBe("C")
  })
})

describe("calendar file", () => {
  const file = createIcs(
    [
      {
        id: "a",
        title: "Tea, scones; and jam",
        start: "2027-05-19T09:00:00-03:00",
        end: "2027-05-19T10:00:00-03:00",
        description: `First line\n${"ção ".repeat(60)}`,
      },
    ],
    "Estuário 2027",
    new Date("2026-12-28T00:00:00Z")
  )

  it("writes UTC dates and escapes text", () => {
    expect(file).toContain("DTSTART:20270519T120000Z\r\n")
    expect(file).toContain("DTSTAMP:20261228T000000Z\r\n")
    expect(file).toContain("SUMMARY:Tea\\, scones\\; and jam\r\n")
    expect(file).toContain("UID:a@estuario-2027\r\n")
    expect(file).toContain("DESCRIPTION:First line\\n")
  })

  it("keeps lines within 75 bytes without breaking characters", () => {
    const lines = file.split("\r\n")
    expect(
      lines.every((line) => new TextEncoder().encode(line).length <= 75)
    ).toBe(true)
    expect(file.replace(/\r\n /g, "")).toContain("ção ".repeat(60).trim())
  })
})
