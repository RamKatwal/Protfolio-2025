# Task 7 — Restyle the secondary pages and add a 404

**Repo:** RamKatwal/Protfolio-2025 · **Branch:** `redesign/07-pages`
**Read first:** `01-design-spec.md`. Uses `Section` and `ExternalLink` from task 4.
**Goal:** Every remaining route uses the same header, column and section rhythm as the home page. There should be no page-specific chrome.

## Pages

### `/about-me`
- Intro block (`mt-40 px-4 max-w-prose`): a short bio in `.prose`, 2–4 paragraphs. Use `TODO(ram)` if the copy isn't available. Keep the existing tagline as a starting point.
- Section **"Photos"**: the existing gallery. Keep the masonry (`columns-2 md:columns-3 gap-5`), but:
  - drop the `rounded-2xl`, borders and `hover:scale-105`. Use plain images with `rounded-sm` at most.
  - use the renamed files from task 2, with real `alt` text and `sizes="(min-width:1024px) 22ch, 45vw"`
  - the 4.9 MB video: see task 8. Here, render it with `poster`, `preload="none"`, `muted loop playsInline`. Only autoplay when `prefers-reduced-motion: no-preference`; otherwise show it paused with controls.
- Section **"Resume"** (optional): a single link to the PDF, if Ram provides one.
- Remove the placeholder social block (also covered in task 6).
- Add `export const metadata = { title: "About" }`.

### `/guestbook`
`Guestbook.tsx` is 452 lines with a "book" opening animation, mouse-tracking, and both overlay and embedded modes.
- Rewrite it as a **simple, accessible form plus a list**, in the reference style:
  - Section **"Sign the guestbook"**: `<form>` with a labelled Name `<input>` and Message `<textarea>`, plus a "Sign" text button. Use the task 3 input styles. Show inline status text (`Sending…`, `Thanks!`, `Something went wrong`) in an `aria-live="polite"` region.
  - Section **"Entries"**: a list of `{name}` (foreground) with `↳ message` (muted) and `<time>` (muted, right gutter on lg), spaced `not-first:mt-5`.
- Keep the existing Supabase table and queries. Read on the server (a server component fetches entries) and write through a **Server Action**, so the anon key isn't the only guard. Validate the length: name 1–40 characters, message 1–280.
- Remove the overlay and mobile-overlay modes along with the mouse-position effect.
- If Supabase isn't configured (task 2), show "Guestbook is offline."

### `/github`
- Keep `GitHubContributions` but restyle it: cells use `--color-muted` for empty days and a zinc ramp ending at `--color-foreground` for active days, with no green. Month and day labels are muted 12px mono.
- Wrap it in a `Section title="GitHub"` with the CTA "Follow on GitHub".
- Fix the hard-coded month offsets (`MONTH_LABELS` with fixed week indexes): calculate the label positions from the actual date range.
- Optional: below the graph, add a short list of public repos from a static `data/repos.json`, using the project-row pattern.

### `/writing`
It currently shows "Soon" with hard-coded `bg-white`/`border-gray-200`, and the posts are placeholders.
- **Default:** remove the route and its nav link. Remove `lib/mdx.ts`, `app/writing/[slug]`, `writingfeed.tsx`, and the MDX deps (`@next/mdx`, `@mdx-js/*`, `gray-matter`) unless the Now section or a notes page uses them.
- **If Ram wants to write:** make it a "Notes" list like the reference's `/notes`, with a date on the left in muted text and the title on the right, plus an `[slug]` page using `.prose` and `.prose-longform`. Ask in the PR before building this.

### `/resources`
It currently embeds a Notion page in a full-height iframe, which is slow and doesn't match the site.
- Replace it with a **redirect** to the Notion URL (`redirect()` from `next/navigation`), or a one-section page with a short description and an external link. Don't use an iframe.

### `app/not-found.tsx` (new)
- Intro-block layout: "404" as the heading, a muted line "This page doesn't exist.", and a "← Back home" link.

## Acceptance criteria
- [ ] Every route uses the shared header and footer, and none has its own border, background or max-width wrapper.
- [ ] No `bg-white`, `gray-*` or hard-coded colour classes are left (`grep -rn "bg-white\|gray-[0-9]" app components`).
- [ ] Guestbook: you can submit an entry with only the keyboard, it appears in the list, and the validation errors are announced to screen readers.
- [ ] `Guestbook.tsx` is under about 150 lines.
- [ ] `/does-not-exist` shows the new 404 page.
- [ ] All pages look right in light and dark mode at 375px and 1440px.
