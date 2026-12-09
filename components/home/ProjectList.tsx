import Image from "next/image";
import { ExternalLink } from "@/components/site/ExternalLink";

export type ProjectItem = {
  title: string;
  description: string;
  url: string | null;
  logo: string;
  platform?: string | null;
  year?: number | null;
  tag?: string;
};

export function ProjectList({ items }: { items: ProjectItem[] }) {
  return (
    <ul>
      {items.map((p) => {
        const meta = [p.platform, p.year].filter(Boolean).join(", ");
        return (
          <li key={p.title} className="grid grid-cols-[1rem_1fr] gap-x-3 not-first:mt-5">
            <Image src={p.logo} alt="" width={16} height={16} className="mt-0.5 size-4 object-contain" />
            <div>
              <p>
                {p.url ? <ExternalLink href={p.url}>{p.title}</ExternalLink> : p.title}
                {p.tag && <mark className="ml-2 text-muted-foreground">{p.tag}</mark>}
              </p>
              <p className="text-pretty text-muted-foreground">
                {p.description}
                {meta && <> · {meta}</>}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
