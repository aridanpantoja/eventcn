"use client"

import * as React from "react"

const getServerSnapshot = () => null

/**
 * The current time, updated every `interval` milliseconds. It's `null` on the
 * server and while hydrating, so the markup matches.
 */
export function useNow(interval = 1000) {
  const subscribe = React.useCallback(
    (onChange: () => void) => {
      const timer = setInterval(onChange, interval)
      return () => clearInterval(timer)
    },
    [interval]
  )
  const getSnapshot = React.useCallback(
    () => Math.floor(Date.now() / interval) * interval,
    [interval]
  )
  return React.useSyncExternalStore<number | null>(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )
}
