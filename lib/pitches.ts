import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const DIR = path.join(process.cwd(), "content/pitches");

export type PitchMeta = {
  slug: string;
  title: string;
  /** One line, shown on the home page card and as the page description. */
  description: string;
  /** Square logo in /public; the card falls back to the title's first letter. */
  logo?: string;
  /** Accent colour for the deck (progress bar, highlights). */
  accent?: string;
  year?: string | number;
  /** Drafts are listed only in development and kept out of the sitemap. */
  draft?: boolean;
};

export type Pitch = { meta: PitchMeta; slides: string[] };

/** A line holding only `---` separates slides (front matter is read off first, so it's safe to reuse). */
const SLIDE_BREAK = /^\s*---\s*$/m;

export function getPitchSlugs(): string[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export function getPitch(slug: string): Pitch | null {
  const file = path.join(DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const slides = content
    .replace(/\r\n/g, "\n")
    .split(SLIDE_BREAK)
    .map((s) => s.trim())
    .filter(Boolean);
  return { meta: { slug, ...data } as PitchMeta, slides };
}

/** Pitches to list: published ones, plus drafts while developing. */
export function listPitches(): PitchMeta[] {
  const showDrafts = process.env.NODE_ENV !== "production";
  return getPitchSlugs()
    .map((s) => getPitch(s)?.meta)
    .filter((m): m is PitchMeta => !!m && (showDrafts || !m.draft));
}
