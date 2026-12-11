import Image from "next/image";
import Link from "next/link";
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
    <ul className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2">
      {items.map((cs) => (
        <li key={cs.title}>
          <figure className="relative grid aspect-video place-content-center overflow-hidden bg-grid">
            {cs.image ? (
              <Image src={cs.image} alt="" fill sizes="(min-width: 640px) 32ch, 90vw" className="object-cover" />
            ) : (
              <Image src={cs.logo} alt="" width={160} height={160} sizes="160px" className="h-16 w-auto max-w-[60%] object-contain" />
            )}
          </figure>
          <h3 className="mt-5">
            {cs.href.startsWith("/") ? (
              <Link href={cs.href}>{cs.title}</Link>
            ) : (
              <ExternalLink href={cs.href}>{cs.title}</ExternalLink>
            )}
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
