"use client"

import * as React from "react"
import { useTheme } from "next-themes"

const ORDER = ["system", "light", "dark"] as const
const LABEL: Record<string, string> = { system: "System", light: "Light", dark: "Dark" }

export function ModeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => setMounted(true), [])

  // "D" flips between light and dark, as before.
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const t = e.target
      if (
        t instanceof HTMLInputElement ||
        t instanceof HTMLTextAreaElement ||
        t instanceof HTMLSelectElement ||
        (t instanceof HTMLElement && t.isContentEditable) ||
        e.metaKey || e.ctrlKey || e.altKey
      ) return
      if (e.key.toLowerCase() === "d") {
        setTheme(resolvedTheme === "dark" ? "light" : "dark")
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [setTheme, resolvedTheme])

  const current = mounted && theme ? theme : "system"
  const next = ORDER[(ORDER.indexOf(current as (typeof ORDER)[number]) + 1) % ORDER.length]

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      className="inline-block min-h-6 hover:text-muted-foreground"
      aria-label={`Theme: ${LABEL[current]}. Switch to ${LABEL[next]}. Shortcut: D`}
    >
      {LABEL[current]}
    </button>
  )
}
