import type { ReactNode } from "react";
import Link from "next/link";
import { ExternalLink } from "./ExternalLink";

type Cta = { href: string; label: string; external?: boolean };

export function Section({
  title,
  id,
  cta,
  children,
}: {
  title: string;
  id?: string;
  cta?: Cta;
  children: ReactNode;
}) {
  const ctaClass = "text-muted-foreground hover:text-foreground";
  return (
    <section className="mt-20 border-t border-separator px-4 pt-20 lg:px-20">
      <div className="mx-auto grid max-w-prose grid-cols-1 items-start gap-y-10 lg:max-w-none lg:grid-cols-[1fr_65ch_1fr]">
        <h2 id={id} className="scroll-mt-20">{title}</h2>
        <div>{children}</div>
        {cta && (
          <footer className="flex lg:justify-end">
            {cta.external ? (
              <ExternalLink href={cta.href} className={ctaClass}>{cta.label}</ExternalLink>
            ) : (
              <Link href={cta.href} className={ctaClass}>{cta.label}</Link>
            )}
          </footer>
        )}
      </div>
    </section>
  );
}
