# Portfolio redesign — ramkatwal.com.np

**Repo:** https://github.com/RamKatwal/Protfolio-2025 (Next.js 16, React 19, Tailwind v4)
**Reference:** https://alexcarpenter.me — source: https://github.com/alexcarpenter/alexcarpenter.me (Astro + Tailwind v4)

Give these tasks to an AI coding agent **one at a time, in order**. Each file stands on its own: paste the whole file as the prompt. Attach `01-design-spec.md` to every task, because every task refers to it.

| # | File | What it does | Depends on |
|---|------|--------------|------------|
| 1 | `01-design-spec.md` | The target design system. This is reference only, not a task | — |
| 2 | `02-task-cleanup.md` | Deletes dead code, assets and dependencies and fixes the build hazards | — |
| 3 | `03-task-design-tokens.md` | Sets up fonts, colours, base styles, link arrows and `.prose` | 2 |
| 4 | `04-task-layout-shell.md` | Removes the sidebar and top bar, adds the single-column layout and footer | 3 |
| 5 | `05-task-home-sections.md` | Rebuilds the home page as stacked sections (Intro, Case studies, Experience, Projects, Now) | 4 |
| 6 | `06-task-content-fixes.md` | Fixes data and copy: dead links, placeholder text and typos | can run with 5 |
| 7 | `07-task-secondary-pages.md` | Restyles About, Guestbook, GitHub and Writing, and adds a 404 page | 4, 5 |
| 8 | `08-task-seo-perf-a11y.md` | Adds metadata, OG image and sitemap, plus image, video, accessibility and motion fixes | 4 |
| 9 | `09-task-qa-checklist.md` | Final check before merging | all |

## Rules for the agent (paste with every task)

- Work on a branch called `redesign/<task-number>`. Open one PR per task.
- **Do not run `npm run build` after every change.** The repo rule in `.agent/rules/instructions.md` says to verify with `npm run dev`. Run one production build only at the end of task 9.
- Don't add new UI libraries. The new design is plain Tailwind plus native HTML (`<details>`, `<dl>`, `<time>`).
- Keep all content in `/data/*.json` (or MDX), not hard-coded in components.
- Don't invent content about Ram. If a fact is missing, leave a `TODO(ram):` comment and list it in the PR description.

## Audit summary (what's wrong today)

**Design / UX**
- The fixed 200px sidebar and 56px top bar make it feel like an app dashboard, not a personal site. The content column is pushed off-centre and bordered on the right.
- Text is too small. Base size is 14px and almost everything uses `text-xs` (12px) in Inter. Hierarchy is weak because all the headings use similar small sizes.
- The search box in the header does nothing.
- The projects marquee auto-scrolls, hijacks the mouse wheel (`preventDefault`) and duplicates every item. Screen readers and crawlers see every project twice.
- The `LinkPreview` hover cards fetch through `api.allorigins.win`, a third-party proxy that is slow and fragile.
- Case study rows change background on hover, but only the title area is hoverable and the row itself isn't a link.
- Dark mode works, but palettes and borders are inconsistent across pages. For example, `/writing` hard-codes `bg-white` and `border-gray-200`.

**Content**
- ASUH MIS, Huskey App and Coinflick link to `#`.
- The AITC experience bullets are a copied developer template ("React/Redux, bundle size") and don't describe UI/UX work. The title has a typo: `UI/UXDesigner`.
- "Annapurna Arts" has the description of a Notion design-resources database. Several projects just say "Technology platform".
- About page social links are placeholders: `linkedin.com`, `twitter.com`, `your.email@example.com`, and `/resume.pdf`, which doesn't exist.
- `projectsMarquee.json` uses `id: 5` twice. The Design.Pin tag reads "LAUNCH NOW".
- `/writing` shows "Soon", and the MDX posts are placeholder Turkish/sample posts. `app/constants.ts` holds fake blog data.

**Code / performance**
- Dead code: `components/desktop/*`, `password-modal`, `shimmer-button`, `floating-dock`, `DailyReads`, `constants.ts`, `dummy.ipynb`, `dummy3.ipynb`.
- There are two `ui` folders (`/components/ui` and `/app/components/ui`) and two `button.tsx` files. Both `framer-motion` and `motion` are installed.
- `lib/supabase.ts` throws at import time if the environment variables are missing, which breaks any page that imports the Guestbook.
- `next.config.ts` allows remote images from **any** host over http and https.
- `/public` is 8.2 MB. It has a 4.9 MB WhatsApp video, a 1.2 MB `book.png`, an 800 KB case-study PNG, and files with spaces in their names (`WhatsApp Image 2026-01-11 at 7.44.25 PM.jpeg`).
- The Gochi Hand font is imported globally for one unused component.
- Broken classes: `text-h1` (not defined), `line-height-1` (not a Tailwind class), `min-w- 0` (typo).
- Metadata is weak: the title is just "Ram Katwal", the description is "Designer", and there's no OG image, sitemap or canonical URL.
