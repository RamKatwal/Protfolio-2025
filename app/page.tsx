import { Intro } from "@/components/home/Intro";
import { CaseStudies } from "@/components/home/CaseStudies";
import { ExperienceList } from "@/components/home/ExperienceList";
import { ProjectList, type ProjectItem } from "@/components/home/ProjectList";
import { ProjectsCarousel } from "@/components/home/ProjectsCarousel";
import { LatestWork } from "@/components/home/LatestWork";
import { Section } from "@/components/site/Section";
import projects from "@/data/projects.json";
import personalProjects from "@/data/personalProjects.json";
import site from "@/data/site.json";
import { getNow } from "@/lib/now";
import { formatDate } from "@/lib/format";
import { done } from "@/lib/todo";

const social = (label: string) =>
  site.socials.find((s) => s.label === label)!.href;

const githubUser = site.socials
  .find((s) => s.label === "GitHub")!
  .handle.replace(/^@/, "");

export default function Home() {
  const now = getNow();
  const nowItems = done(now.items);
  return (
    <>
      <Intro />

      <Section
        title="Case studies"
        id="case-studies"
        cta={{
          href: social("Dribbble"),
          label: "View on Dribbble",
          external: true,
        }}
      >
        <CaseStudies />
      </Section>

      <ProjectsCarousel title="Projects" id="projects" items={projects as ProjectItem[]} />

      <Section
        title="Experience"
        id="experience"
        cta={{
          href: social("LinkedIn"),
          label: "Connect on LinkedIn",
          external: true,
        }}
      >
        <ExperienceList />
      </Section>

      <Section
        title="Latest work"
        id="latest-work"
        cta={{ href: social("GitHub"), label: "View on GitHub", external: true }}
      >
        <LatestWork username={githubUser} />
      </Section>

      <Section title="Side projects" id="side-projects">
        <ProjectList items={personalProjects as ProjectItem[]} />
      </Section>

      {nowItems.length > 0 && (
        <Section
          title="Now"
          id="now"
          aside={
            <p className="text-muted-foreground">
              Updated{" "}
              <time dateTime={now.updated.toISOString().slice(0, 10)}>
                {formatDate(now.updated)}
              </time>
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
    </>
  );
}
