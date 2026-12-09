import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export function getNow() {
  const file = fs.readFileSync(path.join(process.cwd(), "content/now.md"), "utf8");
  const { data, content } = matter(file);
  const items = content
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.startsWith("- "))
    .map((l) => l.slice(2));
  const updated = data.updated instanceof Date ? data.updated : new Date(String(data.updated));
  return { items, updated };
}
