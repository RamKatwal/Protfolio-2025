import site from "@/data/site.json";
import caseStudies from "@/data/caseStudies.json";
import experience from "@/data/experience.json";
import projects from "@/data/projects.json";
import personalProjects from "@/data/personalProjects.json";
import { done, isTodo } from "@/lib/todo";
import { SITE_URL } from "@/lib/site-url";

export const dynamic = "force-static";

/** Plain-Markdown version of the home page for LLM and agent readers. */
export function GET() {
  const lines: string[] = [`# ${site.name}`, "", `${site.role}. ${site.location}`, ""];
  lines.push(`${site.intro.headline} ${site.intro.lead}`, "");
  if (!isTodo(site.intro.body)) lines.push(site.intro.body, "");

  lines.push("## Case studies", "");
  for (const c of caseStudies) {
    const href = c.href.startsWith("/") ? `${SITE_URL}${c.href}` : c.href;
    lines.push(`- [${c.title}](${href}): ${c.description}`);
  }

  lines.push("", "## Experience", "");
  for (const j of experience) {
    lines.push(`- ${j.role}, ${j.company} (${j.startDate}–${j.endDate ?? "now"})`);
    for (const p of done(j.points)) lines.push(`  - ${p}`);
  }

  lines.push("", "## Projects", "");
  for (const p of [...projects, ...personalProjects]) {
    const desc = isTodo(p.description) ? "" : `: ${p.description}`;
    lines.push(p.url ? `- [${p.title}](${p.url})${desc}` : `- ${p.title}${desc}`);
  }

  lines.push("", "## Connect", "");
  for (const s of site.socials) lines.push(`- ${s.label}: ${s.href}`);

  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
