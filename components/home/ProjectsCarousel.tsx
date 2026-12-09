"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ExternalLink } from "@/components/site/ExternalLink";
import { isTodo } from "@/lib/todo";
import type { ProjectItem } from "./ProjectList";

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Full-bleed horizontal scroll-snap row. Slides line up with the 65ch content
 * column and the next slide peeks in from the right. Adds drag-to-scroll,
 * a custom "Drag" cursor, prev/next buttons, progress bar and keyboard support.
 */
export function ProjectsCarousel({ title, id, items }: { title: string; id: string; items: ProjectItem[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [active, setActive] = useState(0);
  const [cursor, setCursor] = useState<{ visible: boolean; label: string; down: boolean }>({
    visible: false,
    label: "Drag",
    down: false,
  });
  const fine = useSyncExternalStore(
    () => () => {},
    () => window.matchMedia("(pointer: fine)").matches,
    () => false,
  );

  // Drag state
  const drag = useRef({ down: false, startX: 0, startScroll: 0, moved: 0, lastX: 0, lastT: 0, v: 0 });
  // Cursor position (target + current) for lerp
  const pos = useRef({ tx: 0, ty: 0, x: 0, y: 0 });

  const updateScroll = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft >= max - 2);
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(updateScroll);
    window.addEventListener("resize", updateScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateScroll);
    };
  }, [updateScroll]);

  // Track the most visible slide
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const ratios = new Map<number, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) ratios.set(Number((e.target as HTMLElement).dataset.index), e.intersectionRatio);
        let best = 0;
        let bestR = -1;
        ratios.forEach((r, i) => {
          if (r > bestR) {
            bestR = r;
            best = i;
          }
        });
        setActive(best);
      },
      { root: el, threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    el.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, [items.length]);

  // Smooth cursor follow
  useEffect(() => {
    if (!fine) return;
    let raf = 0;
    const tick = () => {
      const p = pos.current;
      const k = reducedMotion() ? 1 : 0.2;
      p.x += (p.tx - p.x) * k;
      p.y += (p.ty - p.y) * k;
      if (cursorRef.current) cursorRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [fine]);

  const slideWidth = () => {
    const el = listRef.current;
    const li = el?.querySelector("li");
    if (!el || !li) return 0;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    return li.getBoundingClientRect().width + gap;
  };

  const go = (dir: 1 | -1) => {
    listRef.current?.scrollBy({ left: dir * slideWidth(), behavior: reducedMotion() ? "auto" : "smooth" });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = listRef.current!;
    drag.current = {
      down: true,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      moved: 0,
      lastX: e.clientX,
      lastT: performance.now(),
      v: 0,
    };
    setCursor((c) => ({ ...c, down: true }));
  };

  const onPointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    pos.current.tx = e.clientX;
    pos.current.ty = e.clientY;
    const overLink = !!(e.target as HTMLElement).closest("a");
    const label = overLink ? "Open ↗" : "Drag";
    setCursor((c) => (c.label === label && c.visible ? c : { ...c, visible: true, label }));

    const d = drag.current;
    if (!d.down) return;
    const el = listRef.current!;
    const dx = e.clientX - d.startX;
    d.moved = Math.max(d.moved, Math.abs(dx));
    if (d.moved > 5) {
      el.style.scrollSnapType = "none";
      el.style.scrollBehavior = "auto";
      el.scrollLeft = d.startScroll - dx;
    }
    const now = performance.now();
    const dt = now - d.lastT || 16;
    d.v = (e.clientX - d.lastX) / dt;
    d.lastX = e.clientX;
    d.lastT = now;
  };

  const endDrag = () => {
    const d = drag.current;
    setCursor((c) => ({ ...c, down: false }));
    if (!d.down) return;
    d.down = false;
    const el = listRef.current!;
    if (d.moved <= 5) {
      el.style.scrollSnapType = "";
      return;
    }
    // Momentum, then re-enable snap so it settles on a slide
    const fling = reducedMotion() ? 0 : -d.v * 250;
    el.scrollBy({ left: fling, behavior: "auto" });
    requestAnimationFrame(() => {
      el.style.scrollSnapType = "";
      el.style.scrollBehavior = "";
      // Nudge to the nearest snap point
      const w = slideWidth();
      if (w) {
        const target = Math.round(el.scrollLeft / w) * w;
        el.scrollTo({ left: target, behavior: reducedMotion() ? "auto" : "smooth" });
      }
    });
  };

  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved > 5) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = 0;
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };

  const btn =
    "grid size-10 place-content-center rounded-full border border-separator transition hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-30";

  return (
    <section
      aria-labelledby={id}
      className="relative mt-20 overflow-x-clip border-t border-separator pt-20 [--content-width:min(calc(100vw-2rem),65ch)]"
    >
      <div className="mb-10 px-4 lg:absolute lg:inset-x-0 lg:top-20 lg:mb-0 lg:px-20">
        <div className="mx-auto grid max-w-prose grid-cols-1 lg:max-w-none lg:grid-cols-[1fr_var(--content-width)_1fr]">
          <div className="flex items-center justify-between gap-4 lg:flex-col lg:items-start">
            <h2 id={id} className="scroll-mt-20">{title}</h2>
            <div className="flex gap-2">
              <button type="button" className={btn} onClick={() => go(-1)} disabled={atStart} aria-label="Previous project">
                ←
              </button>
              <button type="button" className={btn} onClick={() => go(1)} disabled={atEnd} aria-label="Next project">
                →
              </button>
            </div>
          </div>
        </div>
      </div>
      <ul
        ref={listRef}
        tabIndex={0}
        aria-label={`${title} gallery, scroll horizontally or use arrow keys`}
        onScroll={updateScroll}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={() => {
          endDrag();
          setCursor((c) => ({ ...c, visible: false }));
        }}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        className={`no-scrollbar flex select-none snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain scroll-smooth px-[max(1rem,calc((100vw-var(--content-width))/2))] scroll-px-[max(1rem,calc((100vw-var(--content-width))/2))] lg:gap-10 ${
          fine ? "cursor-none [&_*]:cursor-none" : ""
        }`}
      >
        {items.map((p, i) => {
          const meta = [p.platform, p.year].filter(Boolean).join(", ");
          const desc = [isTodo(p.description) ? null : p.description, meta || null].filter(Boolean).join(" · ");
          return (
            <li
              key={p.title}
              data-index={i}
              className={`group w-[min(calc(100vw-5rem),65ch)] shrink-0 snap-start bg-background transition-opacity duration-500 ${
                i === active ? "opacity-100" : "opacity-50 hover:opacity-90"
              }`}
            >
              <figure className="grid aspect-video place-content-center overflow-hidden bg-grid transition-[background-position] duration-700 ease-out group-hover:[background-position:12px_12px]">
                <Image
                  src={p.logo}
                  alt=""
                  width={64}
                  height={64}
                  sizes="64px"
                  draggable={false}
                  className="h-10 w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transition-none"
                />
              </figure>
              <h3 className="mt-5">{p.url ? <ExternalLink href={p.url}>{p.title}</ExternalLink> : p.title}</h3>
              {desc && <p className="text-pretty text-muted-foreground">{desc}</p>}
            </li>
          );
        })}
      </ul>

      <div className="mx-auto mt-8 h-px w-[var(--content-width)] bg-separator" aria-hidden>
        <div
          className="h-full origin-left bg-foreground transition-transform duration-150"
          style={{ transform: `scaleX(${Math.max(progress, 1 / Math.max(items.length, 1))})` }}
        />
      </div>

      {fine && (
        <div
          ref={cursorRef}
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-50 mix-blend-difference"
          style={{ opacity: cursor.visible ? 1 : 0, transition: "opacity 200ms" }}
        >
          <div
            className="-ml-10 -mt-10 grid size-20 place-content-center rounded-full bg-white text-xs font-medium uppercase tracking-wide text-black transition-transform duration-200 ease-out"
            style={{ transform: `scale(${cursor.visible ? (cursor.down ? 0.75 : 1) : 0.3})` }}
          >
            {cursor.label}
          </div>
        </div>
      )}
    </section>
  );
}
