import Image from "next/image";
import { ExternalLink } from "@/components/site/ExternalLink";
import { isTodo } from "@/lib/todo";
import type { ProjectItem } from "./ProjectList";

/**
 * Full-bleed horizontal scroll-snap row (CSS only). Slides line up with the
 * 65ch content column and the next slide peeks in from the right.
 */
export function ProjectsCarousel({ title, id, items }: { title: string; id: string; items: ProjectItem[] }) {
  return (
    <section
      aria-labelledby={id}
      className="relative mt-20 overflow-x-clip border-t border-separator pt-20 [--content-width:min(calc(100vw-2rem),65ch)]"
    >
      <div className="mb-10 px-4 lg:absolute lg:inset-x-0 lg:top-20 lg:mb-0 lg:px-20">
        <div className="mx-auto grid max-w-prose grid-cols-1 lg:max-w-none lg:grid-cols-[1fr_var(--content-width)_1fr]">
          <h2 id={id} className="scroll-mt-20">{title}</h2>
        </div>
      </div>
      <ul
        tabIndex={0}
        aria-label={`${title} gallery, scroll horizontally`}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain px-[max(1rem,calc((100vw-var(--content-width))/2))] scroll-px-[max(1rem,calc((100vw-var(--content-width))/2))] lg:gap-10"
      >
        {items.map((p) => {
          const meta = [p.platform, p.year].filter(Boolean).join(", ");
          const desc = [isTodo(p.description) ? null : p.description, meta || null].filter(Boolean).join(" · ");
          return (
            <li key={p.title} className="w-[min(calc(100vw-5rem),65ch)] shrink-0 snap-start bg-background">
              <figure className="grid aspect-video place-content-center bg-grid">
                <Image src={p.logo} alt="" width={64} height={64} sizes="64px" className="h-10 w-auto object-contain" />
              </figure>
              <h3 className="mt-5">{p.url ? <ExternalLink href={p.url}>{p.title}</ExternalLink> : p.title}</h3>
              {desc && <p className="text-pretty text-muted-foreground">{desc}</p>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
