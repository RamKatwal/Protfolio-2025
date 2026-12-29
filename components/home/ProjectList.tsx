import Image from "next/image";
import { isTodo } from "@/lib/todo";
import { PresentLink } from "@/components/pitch/PresentLink";

export type ProjectItem = {
  title: string;
  description: string;
  url: string | null;
  /** Empty: ProjectList shows the title's first letter instead. */
  logo: string;
  platform?: string | null;
  year?: number | null;
  tag?: string;
  /** Opens the link as a fullscreen presentation (pitch decks). */
  present?: boolean;
};

/** Side projects: one full-width card each, so the line under the name fits on one line; logo on a tile, the whole card is the link. */
export function ProjectList({ items }: { items: ProjectItem[] }) {
  return (
    <ul className="grid grid-cols-1 gap-2">
      {items.map((p, i) => {
        const meta = [p.platform, p.year].filter(Boolean).join(", ");
        const second = [isTodo(p.description) ? null : p.description, meta || null].filter(Boolean).join(" · ");
        const internal = p.url?.startsWith("/");
        const inner = (
          <>
            <span className="grid size-9 flex-none place-items-center rounded-lg bg-background shadow-surface dark:bg-zinc-100 transition-[rotate,scale] duration-300 ease-[var(--ease-out)] group-hover:-rotate-6 group-hover:scale-105">
              {p.logo ? (
                <Image src={p.logo} alt="" width={40} height={40} sizes="20px" className="size-5 object-contain" />
              ) : (
                <span aria-hidden className="text-foreground dark:text-zinc-800">{p.title.charAt(0)}</span>
              )}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2 text-foreground">
                <span className="link-draw">{p.title}</span>
                {p.tag && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-green/10 px-1.5 text-[10px]/4 text-green">
                    <span aria-hidden className="size-1 rounded-full bg-green" />
                    {p.tag}
                  </span>
                )}
              </span>
              {second && <span className="block truncate text-muted-foreground">{second}</span>}
            </span>
            {p.url && (
              <span aria-hidden className="text-muted-foreground transition-[translate,color] duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground">
                ↗
              </span>
            )}
          </>
        );
        const card =
          "press-soft group flex items-center gap-3 rounded-xl p-3 shadow-surface transition-[box-shadow] duration-200 hover:[box-shadow:var(--shadow-border-hover)] after:hidden";
        return (
          <li key={p.title} data-reveal style={{ "--i": i } as React.CSSProperties}>
            {p.url && p.present ? (
              <PresentLink href={p.url} className={card}>
                {inner}
                <span className="sr-only"> (opens a fullscreen presentation)</span>
              </PresentLink>
            ) : p.url ? (
              <a href={p.url} className={card} {...(internal ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
                {inner}
                {!internal && <span className="sr-only"> (opens in new tab)</span>}
              </a>
            ) : (
              <div className={card}>{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
