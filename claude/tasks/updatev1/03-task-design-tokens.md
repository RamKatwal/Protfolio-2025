# Task 3 — Design tokens, font and base styles

**Repo:** RamKatwal/Protfolio-2025 · **Branch:** `redesign/03-tokens`
**Read first:** `01-design-spec.md`
**Goal:** Replace the shadcn/Inter token setup with the reference's small mono system. After this task every page will look different (mono font, new colours), but the layout stays the same until task 4.

## Steps

### 1. Font: Geist Mono
In `app/layout.tsx`, replace `Inter` with:
```ts
import { Geist_Mono } from "next/font/google";
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", weight: ["400", "500"] });
```
Apply `geistMono.variable` on `<html>`. Body classes: `font-mono text-xs/5 antialiased`.

### 2. Rewrite `app/globals.css`
Replace the whole file with a token set modelled on the reference's `src/styles/global.css`:
- `@import "tailwindcss";`
- `@custom-variant dark (&:where(.dark, .dark *));`. Keep class-based dark mode because `next-themes` toggles `.dark`.
- `@theme`: reset fonts with `--font-*: initial`, then set `--font-mono: var(--font-geist-mono), ui-monospace, …`. Also map `--color-background`, `--color-foreground`, `--color-muted`, `--color-muted-foreground`, `--color-separator`, `--color-red`, `--color-green`, `--color-purple`, `--color-blue` to CSS variables.
- `:root`: use the light values and `.dark`: use the dark values, exactly as in the spec's colour table (zinc scale).
- `@layer base`:
  - `html, body { background: var(--color-background); color: var(--color-foreground); }`
  - `body { display:flex; flex-direction:column; min-height:100%; }`
  - the **external-link arrow** rule, `a[target="_blank"]:not(:has(svg))::after { … }`, with the `--arrow` SVG mask, copied from the reference
  - `mark, :not(pre) > code` styles (muted background, `rounded-sm`, `px-1`)
  - `:focus-visible { outline: 2px solid var(--color-blue); outline-offset: 4px; }`
- `@layer components`: `.prose` (muted colour, `--gap: 5`, `* + *` margin, foreground underlined links, `li::before "›"`, `blockquote::before "»"`), exactly as the reference does it.
- `@layer utilities`: `.bg-grid` (8px conic-gradient checker in `--color-muted`).
- Keep `.no-scrollbar`. Delete the marquee keyframes, `borderLine*`, `shimmerSlide` and `.thin-scrollbar`, since the layout no longer needs inner scrolling.

### 3. Remove the shadcn colour names
Tokens like `card`, `popover`, `primary`, `secondary`, `accent`, `destructive`, `input` and `ring` go away. Find usages (`grep -rn "bg-accent\|bg-secondary\|bg-primary\|text-primary\|bg-card\|ring-ring" app components`) and map them:
- `bg-accent` / `bg-secondary` / `bg-muted` → remove them (the new design has no filled hover backgrounds), or use `bg-muted` where a fill is really needed, such as code and input fields
- `border-border` → `border-separator`
- `text-accent-foreground` / `text-primary` → `text-foreground`
- Update `components/ui/button.tsx`, `input.tsx`, `textarea.tsx` and `badge.tsx` to use only the new tokens. Inputs: transparent background, `border-separator`, `rounded-sm`, `px-2 py-1`, same 12px mono text.

### 4. Theme provider
In `layout.tsx` keep `ThemeProvider attribute="class" defaultTheme="system" enableSystem`. Add `<meta name="theme-color">` for light (`#fafafa`) and dark (`#09090b`) through Next's `viewport` export.

## Acceptance criteria
- [ ] Every page renders in Geist Mono at 12px/20px.
- [ ] Light background is `#fafafa` and dark is zinc-950. Toggling the theme (`D` key) still works.
- [ ] No class in the codebase references a removed token (`grep` for `accent`, `secondary`, `primary`, `card`, `popover`, `border-border` returns nothing in `app/` and `components/`).
- [ ] External links (any `target="_blank"` link with text) show the small ↗ arrow, and it stays on the same line as the last word.
- [ ] Keyboard focus is visible on every link and button.
