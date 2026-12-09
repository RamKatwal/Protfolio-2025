# Design spec (reference for all tasks)

These values come from the reference site's source code (`alexcarpenter/alexcarpenter.me`, `src/styles/global.css`, `src/layouts/*.astro`, `src/pages/index.astro`). Match the **system**, not the person: same type, rhythm and restraint, with Ram's own content.

## Principles
1. **One column of text and nothing else.** No sidebar, no top bar, no cards, no shadows, no rounded tiles around every logo.
2. **Monospace, small, calm.** One font, one size (12px with a 20px line height), two colours: foreground and muted.
3. **Hierarchy comes from colour and space, not size.** Headings are the same size as body text. Foreground means important and muted means secondary.
4. **Sections are separated by a full-width hairline with a lot of air**: `mt-20 border-t pt-20`.
5. **Native HTML first:** `<details>` accordions, `<dl>` for label/value pairs, `<time>` for dates.
6. **Motion is rare and subtle.** It respects `prefers-reduced-motion`.

## Typography
| Token | Value |
|---|---|
| Font | **Geist Mono** (variable, weights 400–500). In Next: `import { Geist_Mono } from "next/font/google"` |
| Fallback | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace` |
| Body size / line height | `text-xs/5` → 12px / 20px. Set on `<body>` |
| Headings (h1, h2, h3) | **Same size as body**, `font-weight: 400` or `500`, colour `foreground` |
| Text wrapping | `text-balance` on intro headings, `text-pretty` on descriptions |
| Smoothing | `antialiased` |

## Colour (Tailwind zinc scale)
| Token | Light | Dark |
|---|---|---|
| `--background` | zinc-50 `#fafafa` | zinc-950 `#09090b` |
| `--foreground` | zinc-800 | zinc-50 |
| `--muted` (code/mark bg, grid) | zinc-200 | zinc-800 |
| `--muted-foreground` | zinc-500 | zinc-400 |
| `--separator` (all borders) | zinc-200 | zinc-800 |
| Accents (status dots only) | green-600 / purple-600 / red-600 | the -500 versions |

The reference site switches themes only with `prefers-color-scheme`. Ram's site already has a theme toggle (`next-themes` with a `D` keyboard shortcut). **Keep the toggle** but restyle it as a plain text button in the footer (`Theme: System / Light / Dark`). Default to `system`.

## Layout
- Content width: `max-w-prose` (65ch). Horizontal padding is `px-4` on mobile and `lg:px-20` for sections.
- **Page header** (top of every page, `py-20` on body): name as an `<h1>` link to `/`, then two muted lines: role and location.
  ```
  Ram Katwal
  Product Designer at GCS        ← muted
  Kathmandu, Nepal.              ← muted
  ```
- **Intro block**: `mt-40` below the header.
- **Section pattern** (used for every section after the intro):
  ```html
  <section class="mt-20 border-t border-separator px-4 pt-20 lg:px-20">
    <div class="mx-auto grid max-w-prose grid-cols-1 items-start gap-y-10
                lg:max-w-none lg:grid-cols-[1fr_65ch_1fr]">
      <h2>Section title</h2>               <!-- left gutter on desktop -->
      <div>…content…</div>                 <!-- centre 65ch column -->
      <footer class="flex lg:justify-end"> <!-- right gutter: one muted CTA link -->
        <a class="text-muted-foreground hover:text-foreground">View on Dribbble</a>
      </footer>
    </div>
  </section>
  ```
  On mobile the title, content and CTA stack. On desktop (`lg`, 1024px and up) the title sits in the left gutter, the content in the centre column, and the CTA aligns right in the right gutter.

## Components and patterns
- **External link arrow:** any `a[target=_blank]` that doesn't contain an svg gets a small ↗ arrow drawn with CSS `::after` (an SVG mask in `currentColor`). Copy the rule from the reference `global.css`. You don't need an icon component per link.
- **List item (project / PR style):**
  ```
  [16px icon] Title (link)
              muted one-line description
  ```
  Rows are spaced with `not-first:mt-5`. There are no row borders and no hover backgrounds. The hover state is only the link colour.
- **Experience accordion:** `<details name="accordion">` with the first item open. The summary is a 3-column grid `grid-cols-[1fr_max-content_0.625rem]`:
  - left: company logo (16px, monochrome if possible) + company name, and below it `↳ role` in muted text (the `corner-down-right` icon)
  - middle: `Sep 2025–Now` in muted text (year only on mobile)
  - right: a chevron that rotates 180° when open
  - body: indented `ps-6`, `.prose` bullets, then a muted "Tools: Figma, Framer and Notion" line (written with `Intl.ListFormat`)
  - open/close animation uses `::details-content` with opacity, height and a 4px blur, 200ms ease-out, and is disabled for reduced motion. Copy the `<style>` block from the reference `index.astro`.
- **Project gallery:** the reference uses a horizontal swipe carousel. Each slide is a 16:9 `figure` with a `.bg-grid` checker background (8px conic-gradient in `--muted`) and the logo centred. Below it are the linked title and a muted description ending "Built with X, Y and Z." A simple **horizontal scroll-snap row** (CSS only: `overflow-x-auto snap-x`) is fine. Don't port the physics.
- **`.prose`:** muted text colour, `* + *` gap of `spacing × 5`, links in foreground colour with an underline in muted colour, `li::before { content: "›" }`, and `blockquote::before { content: "»" }`.
- **`dl` label/value pairs** (footer, meta): `dt` is muted, `dd` is foreground, with `mt-5` between groups.
- **Skip link:** "Skip to content", visually hidden until focused, blue background.

## Footer (every page)
`mt-20 border-t pt-20`, using the same 3-column grid as the sections:
- left: `<h2>Connect</h2>`
- centre: a `<dl>` of Dribbble / GitHub / X / LinkedIn / Email, with the label in muted text and the handle as a link
- right (right-aligned on lg): a `<dl>` with **Version** (from `package.json`), **Last modified** (build date), **Commit** (short SHA from `VERCEL_GIT_COMMIT_SHA`, linked to GitHub), and the theme toggle
- bottom: a small **Nepal flag** SVG (the reference uses a US flag here). Use a simple, accurate Nepal flag SVG at `w-6`.

## What NOT to copy
- Alex's name, copy, logos, recommendations, Clerk PR feed, OG image, or the `/hdr-white.png` dark-mode heading effect.
- The physics swipe carousel (too complex for the value it adds).
