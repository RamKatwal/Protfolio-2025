"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Fades `[data-reveal]` blocks in as they scroll into view, once each.
 * Without JS, or with reduced motion, everything is simply visible.
 */
export function Reveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    // Only hide what is still below the fold, so nothing on screen blinks out.
    const fold = window.innerHeight;
    el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((n) => {
      if (n.getBoundingClientRect().top < fold) n.classList.add("is-in");
      else io.observe(n);
    });
    el.classList.add("reveal-ready");
    return () => io.disconnect();
  }, []);

  return <div ref={root}>{children}</div>;
}
