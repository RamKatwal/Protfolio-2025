import fs from "node:fs";
import path from "node:path";
import type { CSSProperties } from "react";
import matter from "gray-matter";

const DIR = path.join(process.cwd(), "content/case-studies");

export type CaseStudyMeta = {
  slug: string;
  title: string;
  description: string;
  product?: string;
  role?: string;
  year?: string | number;
  tools?: string;
  cover?: string;
  preview?: string;
  /** One accent colour per study, used sparingly (progress, active contents item, decision labels). */
  accent?: string;
};

export function getCaseStudySlugs(): string[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export function getCaseStudy(slug: string) {
  const file = path.join(DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return { meta: { slug, ...data } as CaseStudyMeta, content };
}

/** True if a /public path exists, so screenshots show up only once they're added. */
export function publicFileExists(src: string): boolean {
  return src.startsWith("/") && fs.existsSync(path.join(process.cwd(), "public", src));
}

/** Intrinsic size of a PNG or JPEG in /public, read from its header, so images reserve the right space. */
export function imageSize(src: string): { width: number; height: number } {
  const fallback = { width: 1600, height: 975 };
  try {
    const b = fs.readFileSync(path.join(process.cwd(), "public", src));
    if (b.readUInt32BE(0) === 0x89504e47) return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
    if (b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i < b.length) {
        const marker = b[i + 1];
        const len = b.readUInt16BE(i + 2);
        if (marker >= 0xc0 && marker <= 0xc3) return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
        i += 2 + len;
      }
    }
  } catch {}
  return fallback;
}

export type SectionKind = "decision" | "default";
export type Section = {
  id: string;
  title: string;
  /** Title without the "Decision N:" prefix. */
  label: string;
  kind: SectionKind;
  /** Decision number, when kind is "decision". */
  num?: number;
  body: string;
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Split the body at each "## " heading so every section gets its own block. */
export function splitSections(content: string): { intro: string; sections: Section[] } {
  const parts = content.split(/^## /m);
  const intro = parts.shift()?.trim() ?? "";
  const sections = parts.map((p): Section => {
    const nl = p.indexOf("\n");
    const title = (nl === -1 ? p : p.slice(0, nl)).trim();
    const body = nl === -1 ? "" : p.slice(nl + 1).trim();
    const d = /^Decision\s+(\d+):\s*(.*)$/i.exec(title);
    return d
      ? { id: slugify(title), title, label: d[2], kind: "decision", num: Number(d[1]), body }
      : { id: slugify(title), title, label: title, kind: "default", body };
  });
  return { intro, sections };
}

/** A near-black accent disappears on the dark theme; there it falls back to the text colour. */
function isVeryDark(hex?: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex ?? "");
  if (!m) return false;
  const n = parseInt(m[1], 16);
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 48;
}

/** Inline style that sets a study's accent. Use with the `cs` class, which derives `--a` for the current theme. */
export function accentStyle(accent?: string): CSSProperties {
  return {
    "--accent": accent,
    ...(isVeryDark(accent) ? { "--accent-dark": "var(--color-foreground)" } : {}),
  } as CSSProperties;
}
