import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Interactive } from "@/components/case-study/Interactive";
import { Markdown } from "@/components/case-study/Markdown";
import { ReadingProgress } from "@/components/case-study/ReadingProgress";
import { Toc } from "@/components/case-study/Toc";
import caseStudies from "@/data/caseStudies.json";
import { accentStyle, getCaseStudy, getCaseStudySlugs, imageSize, publicFileExists, splitSections } from "@/lib/case-studies";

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
    ...(cs.meta.cover ? { openGraph: { images: [cs.meta.cover] } } : {}),
  };
}

/** Same three-column rhythm as the rest of the site (label · 65ch · gutter). Text sits in the middle
 *  column; figures and data blocks run on into the right gutter (col-span-2). */
const SHELL = "mx-auto grid max-w-prose grid-cols-1 lg:max-w-none lg:grid-cols-[1fr_65ch_1fr] lg:gap-x-10";
const MAIN = "min-w-0 lg:col-span-2 lg:max-w-[56rem]";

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

  // "Up next" follows the order of the case studies list, then any study not listed there.
  const listed = caseStudies.map((c) => /^\/case-studies\/([^/]+)$/.exec(c.href)?.[1]).filter(Boolean) as string[];
  const all = getCaseStudySlugs();
  const slugs = [...listed.filter((x) => all.includes(x)), ...all.filter((x) => !listed.includes(x))];
  const nextSlug = slugs.length > 1 ? slugs[(slugs.indexOf(slug) + 1) % slugs.length] : null;
  const next = nextSlug ? getCaseStudy(nextSlug)?.meta : null;
  const decisions = sections.filter((s) => s.kind === "decision").length;

  const cover = meta.cover && publicFileExists(meta.cover) ? { src: meta.cover, ...imageSize(meta.cover) } : null;

  return (
    <div className="cs px-4 lg:px-20" style={accentStyle(meta.accent)}>
      <ReadingProgress />

      <header className="mt-20">
        <div className={SHELL}><Link href="/case-studies" className="group inline-flex w-fit items-center gap-2 text-muted-foreground hover:text-foreground">
          <span aria-hidden className="transition-transform group-hover:-translate-x-0.5">←</span> Case studies
        </Link></div>

        <div className={`${SHELL} mt-16 gap-y-6`}>
          <p className="flex items-center gap-2 self-start text-muted-foreground lg:pt-2">
            <span aria-hidden className="size-1.5 rounded-full bg-[var(--a)]" />
            Case study{meta.year ? ` · ${meta.year}` : ""}
          </p>
          <div className={MAIN}>
            <h1 className="max-w-[24ch] text-balance text-xl leading-tight text-foreground sm:text-2xl">{meta.title}</h1>
            <p className="mt-4 max-w-[55ch] text-pretty text-sm leading-relaxed text-muted-foreground">{meta.description}</p>

            {facts.length > 0 && (
              <dl className="mt-10 grid grid-cols-2 border-y border-separator sm:grid-cols-4">
                {facts.map(([label, value], n) => (
                  <div
                    key={label}
                    className={`flex flex-col gap-1 py-4 pr-4 ${n % 2 ? "border-l pl-4" : ""} ${n > 1 ? "border-t sm:border-t-0" : ""} ${n === 2 ? "sm:border-l sm:pl-4" : ""}`}
                  >
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="text-pretty text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
              {meta.preview && (
                <a
                  href={meta.preview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-separator bg-background px-3 py-1.5 text-foreground transition-colors hover:border-[var(--a)]"
                >
                  <span aria-hidden className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--a)] opacity-60 motion-reduce:hidden" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-[var(--a)]" />
                  </span>
                  Live preview
                  <span className="sr-only">(opens in new tab)</span>
                </a>
              )}
              <span className="text-muted-foreground">
                {meta.preview ? "Clickable prototype · demo data" : null}
                {decisions > 0 && (
                  <>
                    {meta.preview ? " · " : ""}
                    <a href={`#${sections.find((s) => s.kind === "decision")!.id}`} className="hover:text-foreground">
                      {decisions} key decisions ↓
                    </a>
                  </>
                )}
              </span>
            </div>
          </div>
        </div>
      </header>

      <Interactive>
        {cover && (
          <div className={`${SHELL} mt-16`}><div className="hidden lg:block" /><figure className={`reveal ${MAIN}`}>
            <a
              href={cover.src}
              target="_blank"
              rel="noopener noreferrer"
              data-zoom
              data-caption={`${meta.title}: main screen, with demo data`}
              data-width={cover.width}
              data-height={cover.height}
              className="group block cursor-zoom-in overflow-hidden rounded-lg border border-separator bg-white after:hidden"
            >
              <Image
                src={cover.src}
                alt={`${meta.title}: main screen, with demo data`}
                width={cover.width}
                height={cover.height}
                priority
                sizes="(min-width: 1024px) 56rem, 95vw"
                className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.005] motion-reduce:transition-none"
              />
              <span className="sr-only">Open full size</span>
            </a>
          </figure></div>
        )}

        <div className={`${SHELL} mt-20`}>
          <aside>
            <Toc items={sections.map((s) => ({ id: s.id, label: s.label, num: s.num }))} />
          </aside>

          <div className={MAIN}>
            {intro && (
              <div className="cs-prose prose mb-14">
                <Markdown source={intro} />
              </div>
            )}

            {sections.map((s, n) => (
              <section
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-h`}
                className={`scroll-mt-16 ${n ? "mt-16 border-t border-separator pt-16" : ""}`}
              >
                {s.kind === "decision" && (
                  <p className="mb-2 tabular-nums text-[var(--a)]">
                    Decision {String(s.num).padStart(2, "0")}
                    <span className="text-muted-foreground"> / {String(decisions).padStart(2, "0")}</span>
                  </p>
                )}
                <h2 id={`${s.id}-h`} className="max-w-[40ch] text-balance text-base leading-snug text-foreground">
                  {s.label}
                </h2>
                <div className="cs-prose prose mt-6 min-w-0">
                  <Markdown source={s.body} />
                </div>
              </section>
            ))}
          </div>
        </div>
      </Interactive>

      <footer className="mt-24 border-t border-separator pt-16">
        <div className={SHELL}>
          <p className="mb-6 text-muted-foreground lg:mb-0">Up next</p>
          <div className={`flex flex-col gap-6 ${MAIN}`}>
            {next && (
              <Link
                href={`/case-studies/${next.slug}`}
                className="group grid grid-cols-1 items-center gap-5 rounded-lg border border-separator p-3 transition-colors hover:border-muted-foreground sm:grid-cols-[16rem_1fr]"
              >
                {next.cover && publicFileExists(next.cover) && (
                  <span className="block aspect-[16/10] overflow-hidden rounded-md border border-separator bg-white">
                    <Image
                      src={next.cover}
                      alt=""
                      width={640}
                      height={400}
                      sizes="16rem"
                      className="size-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </span>
                )}
                <span className="flex flex-col gap-2 sm:pr-4">
                  <span className="text-sm text-foreground">
                    {next.title}{" "}
                    <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </span>
                  <span className="text-pretty text-muted-foreground">{next.description}</span>
                </span>
              </Link>
            )}
            <Link href="/case-studies" className="text-muted-foreground hover:text-foreground">
              All case studies
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
