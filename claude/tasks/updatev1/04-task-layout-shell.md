# Task 4 — New layout shell: header, section pattern, footer

**Repo:** RamKatwal/Protfolio-2025 · **Branch:** `redesign/04-layout`
**Read first:** `01-design-spec.md` (Layout and Footer sections)
**Goal:** Remove the dashboard chrome (the fixed sidebar and top bar) and put every page in the reference's single centred column with a shared header and footer.

## Steps

### 1. Remove the old chrome
- Delete `app/components/common/Leftbar.tsx`, `header.tsx` and `LayoutClient.tsx`.
- Delete the fake search input. It's not wired to anything.
- In `app/layout.tsx`, render: `<SkipLink/> <SiteHeader/> <main id="main" className="flex-1">{children}</main> <SiteFooter/>`, and give `<body>` the class `py-20`.
- Remove every page-level wrapper that existed only for the old layout: `min-h-[calc(100vh-56px)]`, `border-r border-border`, `max-w-3xl`, `overflow-y-auto`, `md:ml-[200px]` and so on, in `app/page.tsx`, `about-me`, `experience`, `guestbook`, `github`, `resources` and `writing`.

### 2. Create `components/site/` with these components
- **`SkipLink.tsx`**: "Skip to content" → `#main`. Fixed in the top-left, translated off-screen, and it slides in on `focus-visible`. Uses `bg-blue-600 text-white px-3 py-1.5`.
- **`SiteHeader.tsx`**: `px-4`, inner `mx-auto max-w-prose`.
  - `<h1><Link href="/">Ram Katwal</Link></h1>` (no underline, foreground)
  - `<p class="text-muted-foreground">{role}</p>`
  - `<p class="text-muted-foreground">{location}</p>`
  - Read role and location from a new `data/site.json` (see below).
  - Optional small text nav on the right of the same block: `About · Guestbook · GitHub`, in muted text that turns foreground on hover, with `aria-current="page"` on the active link. Keep it to **one line**, with no icons.
- **`Section.tsx`**: implements the spec's section pattern.
  ```tsx
  <Section title="Experience" id="experience" cta={{ href, label, external? }}>{children}</Section>
  ```
  The markup must match the spec exactly: `mt-20 border-t border-separator px-4 pt-20 lg:px-20`, plus the inner grid `lg:grid-cols-[1fr_65ch_1fr]`. The title is an `<h2>` with an `id` for anchor links.
- **`ExternalLink.tsx`**: `<a target="_blank" rel="noopener noreferrer">`. The CSS arrow from task 3 does the rest.
- **`SiteFooter.tsx`**: matches the spec.
  - left: `<h2>Connect</h2>`
  - centre: `<dl>` that loops over `site.json → socials` (Dribbble, GitHub, X, LinkedIn, Email). `dt` is muted, and `dd` is an `ExternalLink` with the handle text (for email, a `mailto:` link without the arrow).
  - right (`lg:text-right`): `<dl>` with Version (`import { version } from "@/package.json"`; bump it to `2.0.0`), Last modified (build date formatted `Dec 09, 2026` with `Intl.DateTimeFormat`), Commit (`process.env.VERCEL_GIT_COMMIT_SHA?.slice(0,7)` linked to `https://github.com/RamKatwal/Protfolio-2025/commit/<sha>`, hidden when the variable isn't set), and Theme (the restyled toggle: a text button that cycles `System → Light → Dark`, with no icon).
  - last row: a small, accurate **Nepal flag SVG** (`w-6`, `aria-label="Nepal"`), in the centre column on lg.

### 3. `data/site.json`
```json
{
  "name": "Ram Katwal",
  "role": "Design Engineer at GCS",
  "location": "Kathmandu, Nepal.",
  "email": "TODO(ram)",
  "socials": [
    { "label": "Dribbble", "handle": "@ramkatwal", "href": "https://dribbble.com/ramkatwal" },
    { "label": "GitHub", "handle": "@RamKatwal", "href": "https://github.com/RamKatwal" },
    { "label": "X", "handle": "@visualsofalex11", "href": "https://x.com/visualsofalex11" },
    { "label": "LinkedIn", "handle": "@ram-katwal", "href": "https://www.linkedin.com/in/ram-katwal/" }
  ]
}
```
The role comes from `experience.json` (the current job). Confirm the city with Ram, then replace the `TODO(ram)` values.

### 4. Restyle the theme toggle
Rewrite `mode-toggle.tsx` as the plain text button described above. Keep the `D` keyboard shortcut. Remove the `Tooltip`, `Kbd` and `Button` imports if they're no longer used, and delete those components if nothing else uses them.

## Acceptance criteria
- [ ] No sidebar, no top bar, no hamburger menu at any width.
- [ ] At 375px the header, sections and footer stack in one column with `px-4` padding and no horizontal scroll.
- [ ] At 1280px or wider the section titles sit in the left gutter, the content in a centred 65ch column, and the CTAs right-aligned.
- [ ] Pressing Tab on page load shows the skip link first.
- [ ] Footer shows Connect links, Version 2.0.0, Last modified, Theme, and the Nepal flag. Commit shows on Vercel and is hidden locally.
- [ ] Every existing route still renders inside the new shell. It may look unfinished until tasks 5 and 7.
