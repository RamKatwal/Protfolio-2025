"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { enterFullscreen, presentNav } from "./present";

/**
 * A link that opens a deck straight into fullscreen. Fullscreen must be requested
 * inside the click, so it's asked for here, then the client-side navigation keeps
 * the same document (and so the same fullscreen) on the pitch page.
 * Modified clicks (new tab, etc.) behave like a normal link.
 */
export function PresentLink({ onClick, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        presentNav.fromSite = true;
        enterFullscreen();
      }}
    />
  );
}
