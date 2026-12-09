"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { Monitor, Moon, Sun } from "lucide-react"

const OPTIONS = [
  { id: "light", label: "Light", Icon: Sun },
  { id: "dark", label: "Dark", Icon: Moon },
  { id: "system", label: "System", Icon: Monitor },
] as const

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

  const current = mounted ? theme ?? "system" : null
  const index = OPTIONS.findIndex((o) => o.id === current)

  return (
    <div role="radiogroup" aria-label="Theme" className="relative inline-flex">
      {index >= 0 && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-7 w-7 rounded-lg bg-neutral-100 transition-transform duration-200 ease-out motion-reduce:transition-none dark:bg-neutral-800"
          style={{ transform: `translateX(${index * 28}px)` }}
        />
      )}
      {OPTIONS.map(({ id, label, Icon }) => {
        const checked = id === current
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={`Switch to ${label} theme`}
            title={id === "system" ? label : `${label} (D)`}
            data-checked={checked}
            onClick={() => setTheme(id)}
            className="relative z-10 inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition-colors duration-100 hover:text-foreground focus-visible:outline-2 data-[checked=true]:text-foreground"
          >
            <Icon className="size-4" aria-hidden="true" />
          </button>
        )
      })}
    </div>
  )
}
