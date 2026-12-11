import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/Container";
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

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();
  const { meta, content } = cs;

  const facts = [
    ["Product", meta.product],
    ["Role", meta.role],
    ["Year", meta.year],
    ["Tools", meta.tools],
  ].filter(([, v]) => v) as [string, string | number][];

  return (
    <Container>
      <p>
        <Link href="/#case-studies" className="text-muted-foreground hover:text-foreground">
          ← Case studies
        </Link>
      </p>

      <header className="mt-10">
        <h1 className="text-foreground">{meta.title}</h1>
        <p className="text-pretty text-muted-foreground">{meta.description}</p>
      </header>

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

      {meta.cover && publicFileExists(meta.cover) && (
        <figure className="relative mt-10 aspect-video overflow-hidden rounded-sm bg-grid">
          <Image src={meta.cover} alt="" fill priority sizes="(min-width: 1024px) 65ch, 90vw" className="object-cover" />
        </figure>
      )}

      <article className="prose mt-10">
        <Markdown source={content} />
      </article>
    </Container>
  );
}
