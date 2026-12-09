# Task 9 — Final QA before merging the redesign

**Repo:** RamKatwal/Protfolio-2025 · **Branch:** merge all `redesign/*` PRs into `main` via a `redesign/release` branch
**Goal:** Check the whole redesign against the reference and the spec, then run **one** production build.

## 1. Side-by-side visual check against alexcarpenter.me
Open both sites at 375px, 768px, 1280px and 1600px, in light and dark mode. For each item, note any differences in the PR:
- [ ] Same font family and size (12px/20px mono). Headings are the same size as body text.
- [ ] Same colour logic: only foreground and muted text, hairline separators, no cards, no shadows.
- [ ] Same section rhythm: `mt-20 border-t pt-20`, a 65ch centre column, the title in the left gutter on lg, and the CTA in the right gutter.
- [ ] Header (name, role, location) on top. The intro starts about 160px below it.
- [ ] Experience accordion looks and animates like the reference.
- [ ] Footer: Connect dl, the version / last modified / commit dl, the flag.
- [ ] External links show the ↗ arrow, and internal links don't.

## 2. Functional checks
- [ ] Every link on every page works. Run a link checker (for example `npx linkinator http://localhost:3000 --recurse`) and fix every 404 and `#` link.
- [ ] Theme: System, Light and Dark all work, the `D` shortcut works, and the choice persists on reload with no flash of the wrong theme.
- [ ] Guestbook: submit, validation, empty state, offline state.
- [ ] `/experience` redirects to `/#experience`, and `/resources` behaves as decided in task 7.
- [ ] 404 page.
- [ ] Keyboard only: Tab through every page. The focus order is logical and the focus ring is always visible.
- [ ] Screen reader quick pass (VoiceOver or NVDA) on `/`: headings list makes sense, links have names, and the accordion announces expanded or collapsed.
- [ ] With "reduce motion" on, there are no blur or scale animations and the video doesn't autoplay.

## 3. Code checks
- [ ] `npm run lint` passes with no warnings.
- [ ] `npx tsc --noEmit` passes.
- [ ] `grep -rn "TODO(ram)" .` (excluding node_modules): list every remaining TODO in the PR for Ram. None of them may be visible as literal "TODO" text on the live site; hide those items until they're filled in.
- [ ] Unused dependencies: `npx depcheck`. Remove anything it flags that's truly unused.
- [ ] **One production build:** `npm run build`. Paste the route table into the PR. `/` should be static (○) with small first-load JS.

## 4. After deploying to a Vercel preview
- [ ] Lighthouse mobile on `/`, `/about-me` and `/guestbook`: Performance at least 95, and 100 for the other three categories.
- [ ] OG preview checked on opengraph.xyz.
- [ ] The footer Commit SHA appears and links to the right commit.

## Done when
Every box is ticked or has a written reason, Ram has reviewed the TODO list, and the preview URL has been shared for sign-off.
