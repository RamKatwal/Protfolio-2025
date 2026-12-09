import Image from "next/image";
import caseStudies from "@/data/caseStudies.json";
import { ExternalLink } from "@/components/site/ExternalLink";
import { formatList } from "@/lib/format";
import { done } from "@/lib/todo";

type CaseStudy = {
  title: string;
  description: string;
  logo: string;
  image?: string;
  href: string;
  links: { label: string; url: string }[];
  tools?: string[];
};

export function CaseStudies() {
  const items = caseStudies as CaseStudy[];
  return (
    <ul className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto">
      {items.map((cs) => (
        <li key={cs.title} className="w-[min(calc(100vw-5rem),65ch)] shrink-0 snap-start">
          <figure className="relative grid aspect-video place-content-center overflow-hidden bg-grid">
            {cs.image ? (
              <Image src={cs.image} alt="" fill sizes="(min-width: 1024px) 65ch, 90vw" className="object-cover" />
            ) : (
              <Image src={cs.logo} alt="" width={40} height={40} sizes="40px" className="h-10 w-auto" />
            )}
          </figure>
          <h3 className="mt-5">
            <ExternalLink href={cs.href}>{cs.title}</ExternalLink>
          </h3>
          <p className="text-pretty text-muted-foreground">{cs.description}</p>
          {cs.links.length > 1 && (
            <p className="text-muted-foreground">
              {cs.links.slice(1).map((l, i) => (
                <span key={l.url}>
                  {i > 0 && ", "}
                  <ExternalLink href={l.url} className="hover:text-foreground">{l.label}</ExternalLink>
                </span>
              ))}
            </p>
          )}
          {done(cs.tools).length > 0 && (
            <p className="text-muted-foreground">Made with {formatList(done(cs.tools))}.</p>
          )}
        </li>
      ))}
    </ul>
  );
}
