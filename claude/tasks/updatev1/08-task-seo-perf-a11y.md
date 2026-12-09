# Task 8 — SEO, performance and accessibility

**Repo:** RamKatwal/Protfolio-2025 · **Branch:** `redesign/08-seo-perf`
**Goal:** Make the site fast, findable and shareable. The reference site has a full set of meta tags, an OG image, a sitemap, an RSS feed and a canonical URL. Ram's has a title of "Ram Katwal" and a description of "Designer".

## SEO and metadata

### `app/layout.tsx` metadata
```ts
export const metadata: Metadata = {
  metadataBase: new URL("https://ramkatwal.com.np"),
  title: { default: "Ram Katwal", template: "%s // Ram Katwal" },
  description: "Ram Katwal is a product designer and design engineer in Nepal, designing thoughtful interfaces and polished digital products.", // TODO(ram) confirm
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "Ram Katwal", locale: "en_US" },
  twitter: { card: "summary_large_image", creator: "@visualsofalex11" },
  icons: { icon: "/icon.svg" },
};
```
Each page exports its own `title` and `description`.

### OG image
Add `app/opengraph-image.tsx` using `ImageResponse` (1200×630). Use the site's own style: zinc-50 background, a Geist Mono name, a muted role and location line, and the `.bg-grid` pattern drawn with CSS. Add a dark variant only if it's simple.

### Crawling
- `app/sitemap.ts`: lists every live route.
- `app/robots.ts`: allow all and point to the sitemap.
- Optional, like the reference's `index.md`: `app/index.md/route.ts`, which returns a plain-Markdown version of the home page for LLM and agent readers.

### Structured data
In the root layout, add JSON-LD `Person` data: `name`, `jobTitle`, `url`, `sameAs` (social links from `site.json`), and `address.addressCountry: "NP"`.

## Performance

| Item | Action |
|---|---|
| `public/aboutusimages/*.mp4` is **4.9 MB** | Re-encode to H.264, at most 720px wide, under 1.5 MB, with no audio track. Add a `poster` JPG (the first frame). If Ram can't re-encode it, ask for the source. Don't commit a bigger file |
| `public/images/Ram.png` 780 KB, `Casestudy_aitchomes.png` 800 KB, `book.png` 1.2 MB | Convert the photos to JPG or AVIF at sensible sizes (Ram.png is shown at 64px). Next's `<Image>` already serves AVIF/WebP, but smaller source files speed up builds and save repo space |
| Logos as PNG | Use SVG where one exists. Otherwise trim them to at most 64px PNG |
| `<Image>` usage | Every image has explicit `width`/`height` and a `sizes` value. Only images above the fold get `priority` (none on home after the redesign) |
| Font | Geist Mono through `next/font` (task 3) is self-hosted and preloaded. Confirm no other fonts are loaded |
| Client JS | Confirm with `next build` output (only once, at the end of task 9) that `/` ships very little client JS. Only the theme toggle should be a client component |
| Analytics | Keep `@vercel/analytics`. Add `@vercel/speed-insights` only if Ram wants it |

## Accessibility

- [ ] One `<h1>` per page. In the site header it's the name. On inner pages, make the page title the `<h1>` and render the name as a `<p>`, or keep the name as `<h1>` site-wide and use `<h2>` for page titles, but be consistent.
- [ ] Landmarks: `<header>`, `<main id="main">`, `<footer>`, `<nav aria-label="Primary">`.
- [ ] Contrast: zinc-500 on zinc-50 is about 4.6:1 and zinc-400 on zinc-950 about 7.8:1, so both pass AA for 12px text. Re-check any new colour pairs. If any muted text fails, darken it one step.
- [ ] Every icon-only control has an `aria-label`. Decorative icons have `aria-hidden="true"`.
- [ ] The external-link arrow is CSS `content: "\2060" / ""`, so screen readers skip it. Add a visually hidden "(opens in new tab)" inside `ExternalLink`.
- [ ] Respect `prefers-reduced-motion` in the accordion, the video autoplay and any transitions.
- [ ] Touch targets are at least 24×24px. The footer and nav links may need `py-1`.
- [ ] `lang="en"` on `<html>`. Already done; keep it.

## Acceptance criteria
- [ ] Sharing `https://ramkatwal.com.np` in Slack, X or LinkedIn shows the OG image, title and description. Check with opengraph.xyz after deploy.
- [ ] `/sitemap.xml` and `/robots.txt` resolve.
- [ ] `/public` is under 2 MB.
- [ ] Lighthouse (mobile) on `/`: Performance at least 95, Accessibility 100, Best Practices 100, SEO 100.
