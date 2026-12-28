"use client"

import * as React from "react"

const EMPTY = "[]"
const listeners = new Set<() => void>()
// Used when storage is blocked, as in some private windows.
const memory = new Map<string, string>()

function read(key: string) {
  try {
    return localStorage.getItem(key) ?? memory.get(key) ?? EMPTY
  } catch {
    return memory.get(key) ?? EMPTY
  }
}

function write(key: string, value: string) {
  memory.set(key, value)
  try {
    localStorage.setItem(key, value)
  } catch {
    // Kept in memory until the page closes.
  }
  listeners.forEach((listener) => listener())
}

function parse(value: string): string[] {
  try {
    const ids: unknown = JSON.parse(value)
    return Array.isArray(ids)
      ? ids.filter((id): id is string => typeof id === "string")
      : []
  } catch {
    return []
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("storage", listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", listener)
  }
}

/** Session ids saved in this browser, shared by every agenda on the page. */
export function useSavedSessions(storageKey: string) {
  const key = `eventcn:${storageKey}:saved`
  const value = React.useSyncExternalStore(
    subscribe,
    () => read(key),
    () => EMPTY
  )
  const saved = React.useMemo(() => parse(value), [value])

  const toggle = React.useCallback(
    (id: string) => {
      const current = parse(read(key))
      write(
        key,
        JSON.stringify(
          current.includes(id)
            ? current.filter((other) => other !== id)
            : [...current, id]
        )
      )
    },
    [key]
  )

  return { saved, toggle }
}
