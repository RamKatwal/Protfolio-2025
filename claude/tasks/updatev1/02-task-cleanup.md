# Task 2 — Clean up dead code, assets and build hazards

**Repo:** RamKatwal/Protfolio-2025 · **Branch:** `redesign/02-cleanup`
**Goal:** Shrink the codebase before redesigning it. Nothing should change visually in this task, except removing the desktop-environment components that are never rendered anyway.

## Steps

### 1. Delete unused files
Confirm each one has no importers with `grep -r` first, then delete:
- `app/components/desktop/` (DesktopEnvironment, Window, DesktopIcon). Nothing imports it.
- `app/components/ui/password-modal.tsx`, `app/components/ui/shimmer-button.tsx`
- `components/ui/floating-dock.tsx`
- `app/components/common/DailyReads.tsx` (only the desktop env used it)
- `app/constants.ts` (fake blog data in Turkish) and the `BlogPost.views` field if nothing else uses it
- `dummy.ipynb`, `dummy3.ipynb`
- `public/window.svg`, `public/globe.svg`, `public/file.svg`, `public/cursor.svg` (Next.js starter leftovers; confirm they're unused)
- `public/images/atlar-dashboard.jpg` and `public/images/book.png` if unused

### 2. Merge the two `ui` folders
There are two folders: `/components/ui` (button, dropdown-menu, kbd) and `/app/components/ui` (badge, button, input, link-preview, textarea, tooltip).
- Keep **one** location: `/components/ui`. Move the survivors there, update the imports, and delete the duplicate `button.tsx`.
- Move `components/theme-provider.tsx` and `components/mode-toggle.tsx` next to them if that makes the structure cleaner.
- Update `components.json` aliases if needed.

### 3. Dependencies
Remove these from `package.json` if they're unused after step 1:
- `@fontsource/gochi-hand`. Also remove `@import "@fontsource/gochi-hand";` from `app/globals.css`.
- `framer-motion` **or** `motion`, keeping at most one. After task 5 neither may be needed. Prefer removing both if nothing imports them.
- `@tabler/icons-react` and `react-icons` if `lucide-react` covers everything (it does on the About page: LinkedIn, X, Mail).
- `remeda` if unused.
- Run `npm install` to update the lockfile.

### 4. Fix the Supabase crash
`lib/supabase.ts` throws at import time when the env vars are missing, which breaks local dev and preview deploys for any page importing the Guestbook. Change it to export `supabase` as `null` when the env vars are missing. Make `Guestbook.tsx` render a quiet "Guestbook is offline" message in that case instead of crashing.

### 5. Lock down remote images
`next.config.ts` allows `hostname: '**'` over both http and https. Replace that with an explicit allowlist of the hosts actually used. Search for `<Image src="http`; it's probably none, since all images are local. If nothing remote is used, remove `remotePatterns` entirely.

### 6. Rename assets with spaces in their names
- `public/aboutusimages/WhatsApp Image 2026-01-11 at 7.44.25 PM.jpeg` → `public/about/photo-01.jpg` (and so on).
- `public/images/ASUHMIS logo.png` → `asuh-mis-logo.png`, `Huskey App.png` → `huskey-logo.png`, `Designdotweb logo.svg` → `designdotweb-logo.svg`, `Desigdotpin.svg` → `designdotpin-logo.svg` (this also fixes the "Desig" typo).
- Update every reference in `/data/*.json` and `app/about-me/page.tsx`.

### 7. Fix broken class names
- `app/page.tsx`: `line-height-1` isn't a Tailwind class. Remove it.
- `casestudysection.tsx`: `min-w- 0` → `min-w-0`, and `text-h1` isn't defined (it's left over from the CSS variables).
- Delete the unused `--font-size-*`, `--line-height-*` and `--chart-*` variables in `globals.css`. Task 3 replaces the token system anyway.

## Acceptance criteria
- [ ] `npm run dev` starts with **no** `.env.local` file, and every route loads (`/`, `/about-me`, `/experience`, `/guestbook`, `/github`, `/writing`, `/resources`).
- [ ] `npm run lint` passes.
- [ ] `grep -r "desktop/\|password-modal\|shimmer\|floating-dock\|gochi" app components` returns nothing.
- [ ] No file in `/public` has a space in its name.
- [ ] The site looks the same as before, apart from the removed dead code.
- [ ] The PR description lists every deleted file and dependency.
