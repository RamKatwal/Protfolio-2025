# Task 6 — Fix content and data

**Repo:** RamKatwal/Protfolio-2025 · **Branch:** `redesign/06-content`
**Goal:** Fix every factual, copy and link problem found in the audit. **Don't invent facts.** Where the right content is unknown, put `"TODO(ram): …"` in the JSON and list it in the PR description so Ram can fill it in.

This can run alongside task 5. If task 5 already changed the data shapes, edit the new files.

## Fixes

### `data/experience.json`
| Problem | Fix |
|---|---|
| AITC title `"UI/UXDesigner"` | → `"UI/UX Designer"` |
| AITC bullets are a copied developer template (React, Redux, bundle size) | Replace with `TODO(ram)` bullets. Suggested prompts for Ram: products designed (AITC Homes app, AMS billing, Guard app), design system work, research and testing, collaboration with developers |
| AITC `"August 2022 - Present"` vs GCS `"Sep 2025 - Present"` | Confirm whether both are current. Use ISO `startDate`/`endDate` (see task 5) |
| Broadway Infosys "Conducting…" | Use past tense ("Ran…") because the role has ended |
| No tools listed | Add `tools: ["Figma", …]` per job, as `TODO(ram)` |

### `data/projectsMarquee.json` (→ `projects.json`)
| Problem | Fix |
|---|---|
| Duplicate `id: 5` (AitcHomes Guard and Huskey App) | Give them unique IDs, or drop `id` and use `title` as the key |
| ASUH MIS, Huskey App, Coinflick have `url: "#"` | Set `url: null`. They render as plain text (task 5). Add a real URL if Ram has one |
| Annapurna Arts description is about "a curated Notion database of design resources" (wrong project) | `TODO(ram)`. It's an art business site, so something like "Website for Annapurna Arts" |
| Postaam "Design and development platform", plus three entries that say "Technology platform" | `TODO(ram)`: one honest line each about what the product is and what Ram did |
| `"AitcHomes Guard"` vs `"AITC Homes App"` naming | Pick one brand spelling ("AITC Homes Guard") and use it everywhere |

### `data/caseStudies.json`
| Problem | Fix |
|---|---|
| AMS "Live Site" goes to a login page (`societypanel.aitc.ai/login`) | Remove it, or relabel it "Product (login required)" |
| Every case study shares the same `previewImage` (`Casestudy_aitchomes.png`) | Give each its own image, or remove the field so the logo-on-grid shows |
| "Websites" uses the `linear.svg` logo (a Linear-style placeholder) | Use a neutral icon or Ram's own mark |
| Inconsistent link labels: "Case Study" / "Figma Link" / "Site" | Standardise on **Case study**, **Figma**, **Live site**, **Notion** |
| ASUH MIS appears as a case study (GCS logo in projects, its own logo in case studies) | Use the same logo in both places |

### `data/personalProjects.json`
- Design.Pin `tag: "LAUNCH NOW"` → `"New"`, or remove it.
- Descriptions: use sentence case ("Minimal bookmarks site").

### `app/about-me/page.tsx`
| Problem | Fix |
|---|---|
| Social links are placeholders: `https://linkedin.com`, `https://twitter.com`, `mailto:your.email@example.com` | Remove this block. The site footer (task 4) already has real links |
| `/resume.pdf` linked but missing | Ask Ram for a PDF and put it at `public/ram-katwal-resume.pdf`, or remove the link |
| Gallery `alt="Gallery Image 1"`… | `TODO(ram)` real descriptions, e.g. `alt="Ram speaking at a design workshop"` |
| Name links to Instagram `design.alex11` via hover preview | Remove it. Instagram can go in the footer socials if Ram wants |

### MDX and writing
- `content/posts/example-post.mdx` and `moving-to-netherlands.mdx` are placeholder or copied posts that aren't Ram's. **Delete them.**
- Task 7 decides what `/writing` becomes.

### Site-wide copy
- Use one spelling of the name everywhere: "Ram Katwal".
- Use sentence case for all headings: "Case studies", "Side projects".
- Replace "© 2026" hard-coding with nothing, since the footer shows Last modified instead.

## Acceptance criteria
- [ ] `grep -rn '"#"' data` returns nothing.
- [ ] `grep -rn "example.com\|linkedin.com\"\|twitter.com\"\|LAUNCH NOW\|UI/UXDesigner" .` (excluding node_modules) returns nothing.
- [ ] Every `TODO(ram)` is listed in the PR description as a checklist for Ram.
- [ ] No content claims something that wasn't already in the repo or confirmed by Ram.
