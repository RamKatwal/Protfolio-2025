# Task 5 — Rebuild the home page as stacked sections

**Repo:** RamKatwal/Protfolio-2025 · **Branch:** `redesign/05-home`
**Read first:** `01-design-spec.md` (Components and patterns). Uses `Section`, `ExternalLink` and `SiteHeader` from task 4.
**Goal:** `app/page.tsx` becomes a server component made of the sections below, in this order. Remove `'use client'`, `ScrollReveal`, `LinkPreview` and `ProjectsMarquee`.

## Section order
1. **Intro** (no border, `mt-40 px-4`, inner `mx-auto max-w-prose`)
2. **Case studies** (gallery)
3. **Experience** (accordion). This moves here from `/experience`.
4. **Projects** (shipped client work)
5. **Side projects**
6. **Now**
7. Footer (from task 4)

---

### 1. Intro
```tsx
<h2 className="text-balance text-muted-foreground">
  <span className="text-foreground">{/* 16px icon, e.g. lucide PenTool */} Designing thoughtful interfaces</span>{" "}
  and building polished digital products, down to the tiny details.
</h2>
<p className="mt-5 text-muted-foreground">{/* 2–3 sentences: current role, what he works on. TODO(ram) to confirm */}</p>
<Link href="/about-me" className="mt-10 inline-flex gap-1 text-muted-foreground hover:text-foreground">More about me →</Link>
```
Put the copy in `data/site.json` as `intro.headline`, `intro.lead` and `intro.body`. Remove the Instagram `LinkPreview` on the name.

### 2. Case studies (`data/caseStudies.json`)
- Use a **horizontal scroll-snap row** with plain CSS: `flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar`. On lg it should bleed past the 65ch column (this is optional; a 2-column grid inside the column is also fine).
- Each item is an `<li class="snap-start shrink-0 w-[min(calc(100vw-5rem),65ch)]">` (or a grid cell) containing:
  - `<figure class="bg-grid grid aspect-video place-content-center">`, with the logo centred at `h-10`. If `previewImage` exists, show it with `object-cover` instead of the grid. Ram is a designer, so real screenshots are better than logos.
  - `<h3 class="mt-5"><ExternalLink href={primaryLink}>{title}</ExternalLink></h3>`
  - `<p class="text-pretty text-muted-foreground">{description}</p>`
  - Secondary links (Live site, Notion, Figma) as a muted, comma-separated row of text links. **No badges or pills.**
- Data shape change: `{ title, description, logo, image?, href, links: [{label, url}], tools?: string[] }`. Write the "Made with Figma and Notion." line from `tools` with `Intl.ListFormat`.
- Section CTA: "View on Dribbble" → `https://dribbble.com/ramkatwal`.
- Delete `app/components/Reusable/casestudysection.tsx` and the `Badge` component if nothing else uses it.

### 3. Experience (`data/experience.json`)
- Change the data to: `{ company, role, startDate: "2025-09", endDate: null | "2025-08", logo, points: string[], tools?: string[] }`, sorted newest first.
- Each item is a `<details name="accordion">`, with the **first one open**, using the spec's summary grid:
  - left: logo (16px, `h-5 w-4`) + company, and below it `↳ role` in muted text
  - middle: `<time dateTime>` in muted text showing `Sep 2025–Now`, or `2025–Now` below `sm`
  - right: a chevron-down that rotates 180° when open
  - body: `ps-6`, `.prose` with `--gap: 2.5`, a bullet `<ul>`, then a muted tools line
- Copy the `details::details-content` transition CSS from the reference into `globals.css`, wrapped in `prefers-reduced-motion: no-preference` where the reference does that.
- Section CTA: "Connect on LinkedIn".
- Delete `app/components/common/Experience.tsx` and `icons.tsx` if unused. Turn `app/experience/page.tsx` into a **redirect to `/#experience`** using `redirect()` from `next/navigation`.

### 4. Projects (`data/projectsMarquee.json` → rename to `data/projects.json`)
- Use the reference's PR-row list pattern, with **no marquee**:
  ```
  [16px logo] Project name ↗
              muted description · Android / Web
  ```
  Rows are spaced `not-first:mt-5`. Projects with no URL render the title as plain text (no link, no arrow) instead of linking to `#`.
- Add `platform` (`"Android" | "iOS" | "Web"`) and `year` to each item. Show them as the muted second line.
- Delete `ProjectsMarquee.tsx`.

### 5. Side projects (`data/personalProjects.json`)
- Same row pattern as Projects. If `tag` is set, render it as a small inline muted `<mark>` (for example `New`). Don't use all caps.
- Delete `PersonalProjects.tsx` and move the markup into a small `ProjectList` component shared with section 4.

### 6. Now (new: `content/now.md`, or `data/now.json`)
- 3–5 bullets in `.prose` saying what Ram is doing these days. Leave a `TODO(ram)` placeholder list.
- Right gutter: `Updated Dec 09, 2026`, read from frontmatter, in muted text, `lg:text-right`.

## Acceptance criteria
- [ ] `app/page.tsx` has no `'use client'`. Every section is a server component, except the theme toggle in the footer.
- [ ] No item appears twice in the DOM (the old marquee duplicated items).
- [ ] No link points to `#`.
- [ ] The Experience accordion works with mouse and keyboard (Enter/Space). Only one item is open at a time (`name="accordion"`), and the first is open on load.
- [ ] With "reduce motion" on in the OS, the accordion opens without the blur or scale animation.
- [ ] `/experience` redirects to `/#experience`.
- [ ] Mobile (375px): the case-study row swipes horizontally with snap, and nothing else scrolls sideways.
- [ ] Lighthouse accessibility score of 100 on `/`.
