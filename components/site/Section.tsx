import type { ReactNode } from "react";
import Link from "next/link";
import { ExternalLink } from "./ExternalLink";

type Cta = { href: string; label: string; external?: boolean };

export function Section({
  title,
  id,
  index,
  count,
  cta,
  aside,
  wide,
  children,
}: {
  title: string;
  id?: string;
  /** Section number shown before the title, e.g. 2 → "02". */
  index?: number;
  /** How many items the section holds, shown after the title. */
  count?: number;
  cta?: Cta;
  /** Right-gutter content; used instead of `cta` when it isn't a single link. */
  aside?: ReactNode;
  /** On desktop, let the content run into the right gutter too (the CTA moves under the title). */
  wide?: boolean;
  children: ReactNode;
}) {
  const ctaClass =
    "group inline-flex items-center gap-1 text-muted-foreground hover:text-foreground";
  const footer = (className: string) =>
    (cta || aside) && (
      <footer className={className} data-reveal>
        {aside ??
          (cta!.external ? (
            <ExternalLink href={cta!.href} className={ctaClass}>
              <span className="link-draw">{cta!.label}</span>
            </ExternalLink>
          ) : (
            <Link href={cta!.href} className={ctaClass}>
              <span className="link-draw">{cta!.label}</span>
              <span
                aria-hidden
                className="transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          ))}
      </footer>
    );
  return (
    <section
      aria-labelledby={id}
      className="mt-20 border-t border-separator px-4 pt-20 lg:px-20"
    >
      <div className="mx-auto grid max-w-prose grid-cols-1 items-start gap-y-10 lg:max-w-none lg:grid-cols-[1fr_65ch_1fr] lg:gap-x-10">
        {/* Sticky on desktop, so the title stays beside a long list. */}
        <div className="lg:sticky lg:top-20" data-reveal>
          <h2 id={id} className="flex scroll-mt-20 items-baseline gap-3">
            {index !== undefined && (
              <span aria-hidden className="tnum text-muted-foreground/70">
                {String(index).padStart(2, "0")}
              </span>
            )}
            <span>{title}</span>
            {count !== undefined && (
              <span className="tnum rounded-full bg-muted px-1.5 text-[10px]/4 text-muted-foreground">
                <span className="sr-only">(</span>
                {count}
                <span className="sr-only"> items)</span>
              </span>
            )}
          </h2>
          {wide && footer("mt-3 hidden lg:flex")}
        </div>
        <div className={wide ? "min-w-0 lg:col-span-2" : "min-w-0"}>
          {children}
        </div>
        {footer(
          wide
            ? "flex lg:hidden"
            : "flex lg:sticky lg:top-20 lg:justify-end lg:text-right",
        )}
      </div>
    </section>
  );
}
