"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Before/after screenshots are exported as one image, "before" stacked on top of "after".
 * Show one half at a time with a toggle, so the pair reads as a change rather than a long scroll.
 * The link still opens the whole image (lightbox, or a new tab without JS).
 */
export function BeforeAfter({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  const [after, setAfter] = useState(false);
  const options = [
    { key: false, label: "Before" },
    { key: true, label: "After" },
  ];

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-4">
        <div role="group" aria-label="Show version" className="relative inline-grid grid-cols-2 rounded-md border border-separator p-0.5">
          <span
            aria-hidden
            className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-[5px] bg-muted transition-transform duration-300 ease-out motion-reduce:transition-none"
            style={{ transform: after ? "translateX(100%)" : "none" }}
          />
          {options.map((o) => (
            <button
              key={o.label}
              type="button"
              aria-pressed={after === o.key}
              onClick={() => setAfter(o.key)}
              className={`relative px-3 py-1 transition-colors ${after === o.key ? (o.key ? "text-[var(--a)]" : "text-foreground") : "text-muted-foreground hover:text-foreground"}`}
            >
              {o.label}
            </button>
          ))}
        </div>
        <span className="text-muted-foreground">October → December build</span>
      </div>

      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        data-zoom
        data-caption={alt}
        data-width={width}
        data-height={height}
        className="group relative block cursor-zoom-in overflow-hidden rounded-md border border-separator bg-[#fafafa] after:hidden"
        style={{ aspectRatio: `${width} / ${height / 2}` }}
      >
        <Image
          src={src}
          alt={`${alt} (${after ? "after" : "before"})`}
          width={width}
          height={height}
          sizes="(min-width: 1024px) 56rem, 95vw"
          className="absolute inset-x-0 top-0 h-auto w-full transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none"
          style={{ transform: after ? "translateY(-50%)" : "none" }}
        />
        <span
          aria-hidden
          className="absolute right-2 top-2 rounded-sm border border-separator bg-background/90 px-1.5 py-0.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
        >
          ⤢ Both
        </span>
        <span className="sr-only">Open both versions full size</span>
      </a>
    </div>
  );
}
