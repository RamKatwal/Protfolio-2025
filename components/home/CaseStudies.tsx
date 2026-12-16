import Image from "next/image";
import Link from "next/link";
import caseStudies from "@/data/caseStudies.json";
import { ExternalLink } from "@/components/site/ExternalLink";

export type CaseStudy = {
  title: string;
  description: string;
  logo: string;
  href: string;
  year?: number | string;
  links: { label: string; url: string }[];
};

/** Compact list: one row per case study, so the section stays scannable as it grows. */
export function CaseStudies({
  items = caseStudies as CaseStudy[],
  limit,
}: { items?: CaseStudy[]; limit?: number } = {}) {
  const shown = limit ? items.slice(0, limit) : items;
  return (
    <ul className="border-t border-separator">
      {shown.map((cs) => {
        const internal = cs.href.startsWith("/");
        const extra = cs.links.slice(1);
        return (
          <li
            key={cs.title}
            className="grid grid-cols-[1rem_1fr_max-content] items-start gap-x-3 border-b border-separator py-4"
          >
            <Image src={cs.logo} alt="" width={16} height={16} sizes="16px" className="mt-0.5 size-4 object-contain" />
            <div className="min-w-0">
              <p>
                {internal ? (
                  <Link href={cs.href} className="hover:underline hover:underline-offset-2">{cs.title}</Link>
                ) : (
                  <ExternalLink href={cs.href} className="hover:underline hover:underline-offset-2">{cs.title}</ExternalLink>
                )}
              </p>
              <p className="text-pretty text-muted-foreground">
                {cs.description}
                {extra.map((l) => (
                  <span key={l.url}>
                    {" · "}
                    <ExternalLink href={l.url} className="hover:text-foreground">{l.label}</ExternalLink>
                  </span>
                ))}
              </p>
            </div>
            <span className="text-muted-foreground">
              {cs.year ?? ""}
              <span aria-hidden className="ml-2">{internal ? "→" : "↗"}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
