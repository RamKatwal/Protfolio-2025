import type { Metadata } from "next";
import { CaseStudies, type CaseStudy } from "@/components/home/CaseStudies";
import { Section } from "@/components/site/Section";
import caseStudies from "@/data/caseStudies.json";
import site from "@/data/site.json";

export const metadata: Metadata = {
  title: "Case studies",
  description: "Every feature and sprint Ram Katwal has designed, as case studies.",
  alternates: { canonical: "/case-studies" },
};

const dribbble = site.socials.find((s) => s.label === "Dribbble")!.href;

export default function CaseStudiesPage() {
  const items = caseStudies as CaseStudy[];
  // Group by year, newest first ("Other" = no year, always last); order within a year follows the JSON.
  const years = [...new Set(items.map((c) => String(c.year ?? "Other")))].sort((a, b) => {
    if (a === "Other") return 1;
    if (b === "Other") return -1;
    return Number(b) - Number(a);
  });

  return (
    <>
      <div className="mt-40 px-4">
        <div className="prose mx-auto max-w-prose">
          <h1 className="text-sm text-foreground">Case studies</h1>
          <p>Features and sprints I&apos;ve worked on, from problem to shipped design.</p>
        </div>
      </div>

      {years.map((year, i) => (
        <Section
          key={year}
          title={year}
          id={`year-${year}`}
          cta={i === 0 ? { href: dribbble, label: "View on Dribbble", external: true } : undefined}
        >
          <CaseStudies items={items.filter((c) => String(c.year ?? "Other") === year)} />
        </Section>
      ))}
    </>
  );
}
