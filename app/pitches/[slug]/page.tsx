import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Deck } from "@/components/pitch/Deck";
import { Slide, slideNotes } from "@/components/pitch/Slide";
import { getPitch, getPitchSlugs } from "@/lib/pitches";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPitchSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPitch(slug);
  if (!p) return {};
  return {
    title: p.meta.title,
    description: p.meta.description,
    alternates: { canonical: `/pitches/${slug}` },
    ...(p.meta.draft ? { robots: { index: false } } : {}),
  };
}

/** The deck covers the whole window (site header and footer sit underneath, out of view). */
export default async function PitchPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPitch(slug);
  if (!p) notFound();
  const { meta, slides } = p;

  return (
    <div style={{ "--deck-accent": meta.accent ?? "var(--color-foreground)" } as CSSProperties}>
      <Deck
        title={meta.title}
        slides={slides.map((s, i) => <Slide key={i} source={s} />)}
        notes={slides.map(slideNotes)}
      />
    </div>
  );
}
