import { Intro, type IntroStats } from "@/components/home/Intro";
import type { CaseStudy } from "@/components/home/CaseStudies";
import { CaseStudyRows, type CaseRow } from "@/components/home/CaseStudyRows";
import { ExperienceList } from "@/components/home/ExperienceList";
import { ProjectList, type ProjectItem } from "@/components/home/ProjectList";
import { ProjectGrid } from "@/components/home/ProjectGrid";
import { LatestWork } from "@/components/home/LatestWork";
import { Reveal } from "@/components/home/Reveal";
import { Section } from "@/components/site/Section";
import caseStudies from "@/data/caseStudies.json";
import experience from "@/data/experience.json";
import projects from "@/data/projects.json";
import personalProjects from "@/data/personalProjects.json";
import site from "@/data/site.json";
import { getNow } from "@/lib/now";
import { formatDate } from "@/lib/format";
import { done } from "@/lib/todo";
import { getCaseStudy, imageSize, publicFileExists, splitSections } from "@/lib/case-studies";

const social = (label: string) => site.socials.find((s) => s.label === label)!.href;

const githubUser = site.socials.find((s) => s.label === "GitHub")!.handle.replace(/^@/, "");

const CASES_ON_HOME = 5;

/** Every listed case study, with what its write-up says: cover, accent, decisions, live link. */
function caseRows(): CaseRow[] {
  return (caseStudies as CaseStudy[]).map((c) => {
    const slug = /^\/case-studies\/([^/]+)$/.exec(c.href)?.[1];
    const cs = slug ? getCaseStudy(slug) : null;
    const cover = cs?.meta.cover && publicFileExists(cs.meta.cover) ? { src: cs.meta.cover, ...imageSize(cs.meta.cover) } : null;
    return {
      title: c.title,
      description: c.description,
      href: c.href,
      year: c.year,
      accent: cs?.meta.accent,
      product: cs?.meta.product?.split(",")[0],
      decisions: cs ? splitSections(cs.content).sections.filter((s) => s.kind === "decision").length : 0,
      preview: cs?.meta.preview,
      cover,
    };
  });
}

/** Years since the earliest role in data/experience.json. */
function yearsDesigning() {
  const first = (experience as { startDate: string }[]).map((j) => j.startDate).sort()[0];
  const [y, m] = first.split("-").map(Number);
  const now = new Date();
  return Math.floor((now.getUTCFullYear() * 12 + now.getUTCMonth() + 1 - (y * 12 + m)) / 12);
}

export default function Home() {
  const now = getNow();
  const nowItems = done(now.items);
  const rows = caseRows();
  const written = rows.filter((r) => r.decisions > 0);
  const stats: IntroStats = [
    { label: "Case studies", value: written.length },
    { label: "Decisions", value: written.reduce((n, r) => n + r.decisions, 0) },
    { label: "Live demos", value: written.filter((r) => r.preview).length },
    { label: "Designing", value: `${yearsDesigning()}+ yrs` },
  ];

  return (
    <Reveal>
      <Intro stats={stats} />

      <Section title="Case studies" id="case-studies" index={1} count={rows.length}>
        <CaseStudyRows
          items={rows.slice(0, CASES_ON_HOME)}
          more={{ href: "/case-studies", label: "View all case studies", total: rows.length }}
        />
      </Section>

      <Section title="Projects" id="projects" index={2} count={projects.length}>
        <ProjectGrid items={projects as ProjectItem[]} />
      </Section>

      <Section
        title="Experience"
        id="experience"
        index={3}
        count={experience.length}
        cta={{ href: social("LinkedIn"), label: "Connect on LinkedIn", external: true }}
      >
        <ExperienceList />
      </Section>

      <Section
        title="Latest work"
        id="latest-work"
        index={4}
        cta={{ href: social("GitHub"), label: "View on GitHub", external: true }}
      >
        <LatestWork username={githubUser} />
      </Section>

      <Section title="Side projects" id="side-projects" index={5} count={personalProjects.length}>
        <ProjectList items={personalProjects as ProjectItem[]} />
      </Section>

      {nowItems.length > 0 && (
        <Section
          title="Now"
          id="now"
          index={6}
          aside={
            <p className="text-muted-foreground">
              Updated{" "}
              <time dateTime={now.updated.toISOString().slice(0, 10)}>{formatDate(now.updated)}</time>
            </p>
          }
        >
          <ul className="prose">
            {nowItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
      )}
    </Reveal>
  );
}
