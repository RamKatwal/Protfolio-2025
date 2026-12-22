"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type Shot = { src: string; caption: string; width: number; height: number };

/**
 * Wraps the case study body and adds two progressive enhancements:
 * - a lightbox for every `a[data-zoom]` (←/→ to step, Esc or backdrop to close);
 *   without JS the link still opens the full image
 * - a gentle reveal for `.reveal` blocks as they scroll into view (off for reduced motion)
 */
export function Interactive({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const [shots, setShots] = useState<Shot[]>([]);
  const [index, setIndex] = useState<number | null>(null);

  // Collect figures, wire clicks, and start the reveal observer.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>("a[data-zoom]"));
    setShots(
      links.map((a) => ({
        src: a.getAttribute("href")!,
        caption: a.dataset.caption ?? "",
        width: Number(a.dataset.width) || 1600,
        height: Number(a.dataset.height) || 975,
      })),
    );

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-zoom]");
      if (!a) return;
      e.preventDefault();
      trigger.current = a;
      setIndex(links.indexOf(a));
    };
    el.addEventListener("click", onClick);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let io: IntersectionObserver | undefined;
    if (!reduce && "IntersectionObserver" in window) {
      el.classList.add("reveal-ready");
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io!.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      el.querySelectorAll(".reveal").forEach((r) => io!.observe(r));
    }

    return () => {
      el.removeEventListener("click", onClick);
      io?.disconnect();
    };
  }, []);

  const open = index !== null;

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      // showModal focuses the first focusable element; start on Close instead.
      d.querySelector<HTMLButtonElement>("[data-close]")?.focus();
      document.documentElement.style.overflow = "hidden";
    }
    if (!open && d.open) d.close();
  }, [open]);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (by: number) => setIndex((i) => (i === null || !shots.length ? i : (i + by + shots.length) % shots.length)),
    [shots.length],
  );

  const onClosed = () => {
    document.documentElement.style.overflow = "";
    setIndex(null);
    trigger.current?.focus();
  };

  const shot = index !== null ? shots[index] : null;

  return (
    <div ref={root}>
      {children}

      <dialog
        ref={dialog}
        aria-label={shot ? `Image ${index! + 1} of ${shots.length}: ${shot.caption}` : "Image viewer"}
        onClose={onClosed}
        onCancel={close}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget || (e.target as HTMLElement).dataset.backdrop != null) close();
        }}
        className="cs-lightbox m-0 h-dvh max-h-none w-dvw max-w-none bg-transparent p-0 text-foreground backdrop:bg-zinc-950/85 backdrop:backdrop-blur-sm"
      >
        {shot && (
          <div data-backdrop className="flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-10">
            <div data-backdrop className="flex w-full max-w-7xl items-center justify-between gap-4 text-zinc-300">
              <span className="tabular-nums">
                {String(index! + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}
              </span>
              <span className="flex gap-2">
                <a href={shot.src} target="_blank" rel="noopener noreferrer" className="rounded-sm border border-zinc-700 px-2 py-1 hover:border-zinc-400 hover:text-zinc-50">
                  Original
                </a>
                <button type="button" onClick={close} data-close className="rounded-sm border border-zinc-700 px-2 py-1 hover:border-zinc-400 hover:text-zinc-50">
                  Close <span aria-hidden>Esc</span>
                </button>
              </span>
            </div>

            <div data-backdrop className="relative flex min-h-0 w-full max-w-7xl flex-1 items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element -- full-size original, already optimised on disk */}
              <img
                key={shot.src}
                src={shot.src}
                alt={shot.caption}
                width={shot.width}
                height={shot.height}
                className="cs-lightbox-img max-h-full w-auto max-w-full rounded-md bg-white object-contain shadow-2xl"
              />
            </div>

            <div data-backdrop className="flex w-full max-w-7xl items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous image"
                className="shrink-0 rounded-sm border border-zinc-700 px-3 py-1.5 text-zinc-300 hover:border-zinc-400 hover:text-zinc-50"
              >
                ←
              </button>
              <p className="max-w-[65ch] text-pretty text-center text-zinc-200">{shot.caption}</p>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next image"
                className="shrink-0 rounded-sm border border-zinc-700 px-3 py-1.5 text-zinc-300 hover:border-zinc-400 hover:text-zinc-50"
              >
                →
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
