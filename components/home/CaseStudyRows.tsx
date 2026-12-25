"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ExternalLink } from "@/components/site/ExternalLink";

export type CaseRow = {
  title: string;
  description: string;
  href: string;
  year?: number | string;
  accent?: string;
  product?: string;
  decisions: number;
  preview?: string;
  cover: { src: string; width: number; height: number } | null;
};

/**
 * Numbered rows, each one a link. On wide screens the hovered row's cover appears in the
 * right gutter and glides to that row; moving between rows cross-fades the covers.
 * Smaller screens get a thumbnail in the row instead.
 */
export function CaseStudyRows({ items, more }: { items: CaseRow[]; more?: { href: string; label: string; total: number } }) {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [y, setY] = useState(0);

  const show = (i: number, el: HTMLElement) => {
    setActive(i);
    setY(el.offsetTop);
  };

  return (
    <div className="relative">
      <ol ref={list} className="border-t border-separator" onPointerLeave={() => setActive(null)}>
        {items.map((cs, i) => {
          const internal = cs.href.startsWith("/");
          const accent = cs.accent ?? "var(--color-foreground)";
          return (
            <li
              key={cs.href}
              data-reveal
              style={{ "--i": i, "--a": accent } as React.CSSProperties}
              onPointerEnter={(e) => e.pointerType === "mouse" && show(i, e.currentTarget)}
              onFocusCapture={(e) => show(i, e.currentTarget)}
              onBlurCapture={() => setActive(null)}
              className="press-soft group relative isolate grid grid-cols-[4.5rem_1fr_max-content] items-start gap-x-4 border-b border-separator py-5 xl:grid-cols-[1.5rem_1fr_max-content]"
            >
              {/* Hover wash: grows from the row's middle, behind the content. */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-[-0.75rem] inset-y-1 -z-10 scale-y-90 rounded-lg bg-muted/50 opacity-0 transition-[opacity,scale] duration-200 ease-out group-hover:scale-y-100 group-hover:opacity-100"
              />

              <span className="tnum hidden pt-px text-muted-foreground/70 transition-colors duration-200 group-hover:text-[var(--a)] xl:block">
                {String(i + 1).padStart(2, "0")}
              </span>

              {cs.cover ? (
                <span className="relative block aspect-[4/3] overflow-hidden rounded-md bg-white outline outline-1 -outline-offset-1 outline-black/10 xl:hidden dark:outline-white/10">
                  <Image src={cs.cover.src} alt="" fill sizes="72px" className="object-cover object-left-top" />
                </span>
              ) : (
                <span aria-hidden className="xl:hidden" />
              )}

              <div className="min-w-0">
                <p className="text-foreground">
                  {internal ? (
                    <Link href={cs.href} className="outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:outline-2 focus-visible:after:outline-blue">
                      <span className="link-draw">{cs.title}</span>
                    </Link>
                  ) : (
                    <ExternalLink href={cs.href} className="after:absolute after:inset-0">
                      <span className="link-draw">{cs.title}</span>
                    </ExternalLink>
                  )}
                </p>
                <p className="mt-0.5 text-pretty text-muted-foreground">{cs.description}</p>
                <p className="mt-2 flex flex-wrap items-center gap-x-2 text-muted-foreground/80">
                  {cs.product && (
                    <span className="inline-flex items-center gap-1.5">
                      <span aria-hidden className="size-1.5 rounded-full bg-[var(--a)]" />
                      {cs.product}
                    </span>
                  )}
                  {cs.decisions > 0 && (
                    <>
                      <span aria-hidden>·</span>
                      <span>{cs.decisions} decisions</span>
                    </>
                  )}
                  {cs.preview && (
                    <>
                      <span aria-hidden>·</span>
                      {/* Sits above the row's stretched link, so it stays its own target. */}
                      <ExternalLink href={cs.preview} className="relative z-10 hover:text-foreground">
                        Live preview
                      </ExternalLink>
                    </>
                  )}
                </p>
              </div>

              <span className="tnum flex items-center gap-2 text-muted-foreground">
                {cs.year}
                <span aria-hidden className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:text-foreground">
                  {internal ? "→" : "↗"}
                </span>
              </span>
            </li>
          );
        })}
      </ol>

      {more && more.total > items.length && (
        <Link href={more.href} className="press group mt-5 inline-flex items-center gap-1 text-muted-foreground hover:text-foreground" data-reveal>
          <span className="link-draw">{more.label}</span>
          <span className="tnum rounded-full bg-muted px-1.5 text-[10px]/4">+{more.total - items.length}</span>
          <span aria-hidden className="transition-transform duration-200 ease-out group-hover:translate-x-0.5">→</span>
        </Link>
      )}

      {/* The floating preview, in the right gutter. Decorative: the rows carry all the content. */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-[calc(100%+2.5rem)] top-0 hidden w-[min(22rem,calc((100vw-65ch-15rem)/2))] transition-[translate,opacity] duration-300 ease-[var(--ease-out)] xl:block"
        style={{ translate: `0 ${y}px`, opacity: active === null ? 0 : 1 }}
      >
        <div className="relative aspect-[16/11] overflow-hidden rounded-xl bg-white shadow-surface dark:bg-zinc-900">
          {items.map((cs, i) =>
            cs.cover ? (
              <Image
                key={cs.href}
                src={cs.cover.src}
                alt=""
                fill
                sizes="22rem"
                className="object-cover object-left-top transition-[opacity,scale,filter] duration-300 ease-out"
                style={{
                  opacity: active === i ? 1 : 0,
                  scale: active === i ? "1" : "1.04",
                  filter: active === i ? "blur(0)" : "blur(6px)",
                }}
              />
            ) : null,
          )}
        </div>
        {active !== null && (
          <p className="mt-2 truncate text-muted-foreground" style={{ color: items[active].accent }}>
            {items[active].title}
          </p>
        )}
      </div>
    </div>
  );
}
