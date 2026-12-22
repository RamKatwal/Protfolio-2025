import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CaseStudies, type CaseStudy } from "@/components/home/CaseStudies";
import { Section } from "@/components/site/Section";
import caseStudies from "@/data/caseStudies.json";
import site from "@/data/site.json";
import { accentStyle, getCaseStudy, imageSize, publicFileExists, splitSections } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Case studies",
  description: "Every feature and sprint Ram Katwal has designed, as case studies.",
  alternates: { canonical: "/case-studies" },
};

const dribbble = site.socials.find((s) => s.label === "Dribbble")!.href;

export default function CaseStudiesPage() {
  const items = caseStudies as CaseStudy[];

  // Full write-ups on this site get a card with their cover; everything else stays in the compact list.
  const featured = items.flatMap((c) => {
    const slug = /^\/case-studies\/([^/]+)$/.exec(c.href)?.[1];
    const cs = slug ? getCaseStudy(slug) : null;
    if (!cs) return [];
    const cover = cs.meta.cover && publicFileExists(cs.meta.cover) ? { src: cs.meta.cover, ...imageSize(cs.meta.cover) } : null;
    const decisions = splitSections(cs.content).sections.filter((s) => s.kind === "decision").length;
    return [{ ...c, meta: cs.meta, cover, decisions }];
  });
  const other = items.filter((c) => !featured.some((f) => f.href === c.href));

  return (
    <>
      <div className="mt-40 px-4">
        <div className="prose mx-auto max-w-prose">
          <h1 className="text-sm text-foreground">Case studies</h1>
          <p>Features and sprints I&apos;ve worked on, from problem to shipped design.</p>
        </div>
      </div>

      <section aria-labelledby="featured" className="mt-20 border-t border-separator px-4 pt-20 lg:px-20">
        <div className="mx-auto grid max-w-prose grid-cols-1 gap-y-10 lg:max-w-none lg:grid-cols-[1fr_65ch_1fr] lg:gap-x-10">
          <div className="flex flex-col gap-1">
            <h2 id="featured" className="scroll-mt-20">Full write-ups</h2>
            <p className="text-pretty text-muted-foreground">Problem, decisions, and what I left out</p>
          </div>

          <ul className="grid min-w-0 grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:col-span-2 lg:max-w-[56rem]">
            {featured.map((f, n) => {
              const lead = n === 0;
              return (
                <li key={f.href} className={lead ? "md:col-span-2" : ""}>
                  <Link
                    href={f.href}
                    className={`cs group grid gap-5 ${lead ? "md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-end md:gap-8" : ""}`}
                    style={accentStyle(f.meta.accent)}
                  >
                    <span className="relative block aspect-[16/10] overflow-hidden rounded-lg border border-separator bg-white transition-colors group-hover:border-[var(--a)]">
                      {f.cover && (
                        <Image
                          src={f.cover.src}
                          alt=""
                          width={f.cover.width}
                          height={f.cover.height}
                          priority={n < 2}
                          sizes={lead ? "(min-width: 768px) 44rem, 95vw" : "(min-width: 768px) 36rem, 95vw"}
                          className="size-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                        />
                      )}
                    </span>

                    <span className="flex flex-col gap-3">
                      <span className="flex items-center gap-2 text-muted-foreground">
                        <span aria-hidden className="size-1.5 rounded-full bg-[var(--a)]" />
                        {[f.meta.product?.split(",")[0], f.meta.year].filter(Boolean).join(" · ")}
                      </span>
                      <span className={`text-balance text-foreground ${lead ? "text-lg leading-tight" : "text-sm"}`}>
                        {f.title}{" "}
                        <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
                      </span>
                      <span className="text-pretty text-muted-foreground">{f.description}</span>
                      {f.decisions > 0 && (
                        <span className="text-muted-foreground">
                          {f.decisions} decisions{f.meta.preview ? " · live prototype" : ""}
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {other.length > 0 && (
        <Section title="Other work" id="other-work" cta={{ href: dribbble, label: "View on Dribbble", external: true }}>
          <CaseStudies items={other} />
        </Section>
      )}
    </>
  );
}
