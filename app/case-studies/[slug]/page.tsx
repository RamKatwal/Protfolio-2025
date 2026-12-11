import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/components/case-study/Markdown";
import { getCaseStudy, getCaseStudySlugs, publicFileExists } from "@/lib/case-studies";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  return {
    title: cs.meta.title,
    description: cs.meta.description,
    alternates: { canonical: `/case-studies/${slug}` },
  };
}

/** Split the body at each "## " heading so every section gets its own row. */
function splitSections(content: string) {
  const parts = content.split(/^## /m);
  const intro = parts.shift()?.trim() ?? "";
  const sections = parts.map((p) => {
    const nl = p.indexOf("\n");
    const title = (nl === -1 ? p : p.slice(0, nl)).trim();
    const body = nl === -1 ? "" : p.slice(nl + 1).trim();
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    return { title, id, body };
  });
  return { intro, sections };
}

/** Same three-column rhythm as the home page sections: label · 65ch content · gutter. */
const ROW =
  "mx-auto grid max-w-prose grid-cols-1 gap-y-5 lg:max-w-none lg:grid-cols-[1fr_65ch_1fr] lg:gap-x-10";

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();
  const { meta, content } = cs;
  const { intro, sections } = splitSections(content);

  const facts = [
    ["Product", meta.product],
    ["Role", meta.role],
    ["Year", meta.year],
    ["Tools", meta.tools],
  ].filter(([, v]) => v) as [string, string | number][];

  const slugs = getCaseStudySlugs();
  const nextSlug = slugs.length > 1 ? slugs[(slugs.indexOf(slug) + 1) % slugs.length] : null;
  const next = nextSlug ? getCaseStudy(nextSlug)?.meta : null;

  return (
    <div className="px-4 lg:px-20">
      <header className={`${ROW} mt-20`}>
        <p>
          <Link href="/#case-studies" className="text-muted-foreground hover:text-foreground">
            ← Case studies
          </Link>
        </p>
        <div>
          <h1 className="text-balance text-sm text-foreground">{meta.title}</h1>
          <p className="mt-2 text-pretty text-muted-foreground">{meta.description}</p>

          {facts.length > 0 && (
            <dl className="mt-10 grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-4">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          {meta.preview && (
            <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2">
              <a
                href={meta.preview}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-separator px-3 py-1.5 text-foreground hover:bg-muted"
              >
                Live preview
                <span className="sr-only">(opens in new tab)</span>
              </a>
              <span className="text-muted-foreground">Clickable prototype with mock data</span>
            </p>
          )}
        </div>
      </header>

      {meta.cover && publicFileExists(meta.cover) && (
        <figure className="mx-auto mt-20 max-w-5xl overflow-hidden rounded-sm border border-separator">
          <a href={meta.cover} target="_blank" rel="noopener noreferrer" className="block after:hidden">
            <Image
              src={meta.cover}
              alt={`${meta.title}: main screen`}
              width={1600}
              height={975}
              priority
              sizes="(min-width: 1024px) 64rem, 95vw"
              className="h-auto w-full"
            />
            <span className="sr-only">Open full size (opens in new tab)</span>
          </a>
        </figure>
      )}

      {intro && (
        <div className={`${ROW} mt-20`}>
          <div />
          <div className="prose">
            <Markdown source={intro} />
          </div>
        </div>
      )}

      {sections.map((s) => (
        <section key={s.id} aria-labelledby={s.id} className="mt-20 border-t border-separator pt-20">
          <div className={ROW}>
            <h2 id={s.id} className="scroll-mt-20 text-foreground lg:sticky lg:top-20 lg:self-start">
              {s.title}
            </h2>
            <div className="prose min-w-0">
              <Markdown source={s.body} />
            </div>
          </div>
        </section>
      ))}

      <footer className="mt-20 border-t border-separator pt-20">
        <div className={ROW}>
          <p className="text-muted-foreground">Up next</p>
          <div className="flex flex-col gap-5">
            {next && (
              <Link href={`/case-studies/${next.slug}`} className="group">
                <span className="text-foreground group-hover:underline group-hover:underline-offset-2">
                  {next.title} →
                </span>
                <span className="block text-pretty text-muted-foreground">{next.description}</span>
              </Link>
            )}
            <Link href="/#case-studies" className="text-muted-foreground hover:text-foreground">
              All case studies
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
