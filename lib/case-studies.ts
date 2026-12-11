import fs from "node:fs";
import path from "node:path";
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
