"use client";

import { useEffect, useState } from "react";

export type TocItem = { id: string; label: string; num?: number };

/** Sticky contents list. The section being read is marked with an accent tick. */
export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((it) => document.getElementById(it.id)).filter(Boolean) as HTMLElement[];
    const visible = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting);
        // The first section (in page order) that touches the reading band wins.
        const first = items.find((it) => visible.get(it.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="sticky top-20 hidden max-h-[calc(100vh-7rem)] overflow-y-auto no-scrollbar lg:block">
      <p className="mb-4 text-muted-foreground">On this page</p>
      <ol className="flex flex-col border-l border-separator">
        {items.map((it) => {
          const on = it.id === active;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={on ? "location" : undefined}
                className={`-ml-px flex gap-2 border-l py-1.5 pl-3 text-pretty transition-colors ${
                  on ? "border-[var(--a)] text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {it.num != null && (
                  <span aria-hidden className={`tabular-nums ${on ? "text-[var(--a)]" : ""}`}>
                    {String(it.num).padStart(2, "0")}
                  </span>
                )}
                <span>
                  {it.num != null && <span className="sr-only">Decision {it.num}: </span>}
                  {it.label}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
