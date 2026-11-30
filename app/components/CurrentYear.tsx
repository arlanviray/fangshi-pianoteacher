"use client"

import { useSyncExternalStore } from "react"

const subscribe = () => () => {}

/**
 * The visitor's current year. The static HTML has the build year, and the
 * browser corrects it, so the footer doesn't go out of date between deploys.
 */
export default function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => new Date().getFullYear(),
  )
  return <>{year}</>
}
