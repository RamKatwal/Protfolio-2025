import Image from "next/image";
import { isTodo } from "@/lib/todo";
import type { ProjectItem } from "./ProjectList";

/**
 * Projects as tiles: the logo on a dotted surface, a platform pill, and a title below.
 * The first tile spans the row, so seven projects still close on an even grid.
 * Tiles with a link lift their logo and show an arrow on hover; the rest stay still.
 */
export function ProjectGrid({ items }: { items: ProjectItem[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8">
      {items.map((p, i) => {
        const wide = i === 0 && items.length % 2 === 1;
        const desc = isTodo(p.description) ? null : p.description;
        const body = (
          <>
            <span
              className={`relative grid place-items-center overflow-hidden rounded-xl bg-dots shadow-surface transition-[box-shadow,background-position] duration-500 ease-[var(--ease-out)] ${
                wide ? "aspect-[2/1] sm:aspect-[21/9]" : "aspect-3/2"
              } ${p.url ? "group-hover:[background-position:6px_6px] group-hover:[box-shadow:var(--shadow-border-hover)]" : ""}`}
            >
              {p.platform && (
                <span className="absolute start-2.5 top-2.5 rounded-full bg-background/80 px-2 text-[10px]/5 text-muted-foreground shadow-surface backdrop-blur-sm">
                  {p.platform}
                </span>
              )}
              {p.url && (
                <span
                  aria-hidden
                  className="absolute end-2.5 top-2.5 grid size-6 place-items-center rounded-full bg-foreground text-background opacity-0 transition-[opacity,translate,scale] duration-200 ease-out [translate:-4px_4px] scale-90 group-hover:opacity-100 group-hover:[translate:0_0] group-hover:scale-100 group-focus-visible:opacity-100"
                >
                  ↗
                </span>
              )}
              <Image
                src={p.logo}
                alt=""
                width={96}
                height={96}
                sizes="48px"
                className={`h-10 w-auto object-contain drop-shadow-sm dark:box-content dark:rounded-lg dark:bg-zinc-100 dark:p-1.5 transition-[translate,scale] duration-300 ease-[var(--ease-out)] ${
                  wide ? "sm:h-12" : ""
                } ${p.url ? "group-hover:-translate-y-0.5 group-hover:scale-[1.06]" : ""}`}
              />
            </span>
            <span className="mt-3 block text-foreground">
              <span className={p.url ? "link-draw" : ""}>{p.title}</span>
            </span>
            {desc && <span className="mt-0.5 block text-pretty text-muted-foreground">{desc}</span>}
          </>
        );
        return (
          <li key={p.title} data-reveal style={{ "--i": i } as React.CSSProperties} className={wide ? "col-span-2" : ""}>
            {p.url ? (
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="press-soft group block outline-none after:hidden focus-visible:[&>span:first-child]:outline-2 focus-visible:[&>span:first-child]:outline-blue">
                {body}
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            ) : (
              <div className="block">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
