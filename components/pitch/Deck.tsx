"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { enterFullscreen, exitFullscreen, presentNav } from "./present";

type Screen = "slide" | "black" | "white";

let decksOpen = 0;

/** Shortcuts, following PowerPoint / Keynote / Google Slides / reveal.js. Shown in the ? overlay. */
const SHORTCUTS: [string, string][] = [
  ["→  ↓  Space  PageDown  Enter  N", "Next slide"],
  ["←  ↑  PageUp  Backspace  P", "Previous slide"],
  ["Home / End", "First / last slide"],
  ["Number + Enter", "Go to slide"],
  ["Click right / left side", "Next / previous"],
  ["Swipe", "Next / previous (touch)"],
  ["F", "Toggle fullscreen"],
  ["O  or  G", "Slide overview"],
  ["S", "Speaker notes"],
  ["B  or  .", "Black screen"],
  ["W  or  ,", "White screen"],
  ["?", "This help"],
  ["Esc", "Close overlay, leave fullscreen, then exit"],
];

/**
 * Full-window slide presenter. Slides are rendered on the server and passed in.
 * The slide frame is letterboxed to 16:9 and every slide size is in container units,
 * so it scales from a phone to a projector. The current slide lives in the URL hash (#3).
 */
export function Deck({
  slides,
  notes,
  title,
}: {
  slides: ReactNode[];
  notes: (string | null)[];
  title: string;
}) {
  const total = slides.length;
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [screen, setScreen] = useState<Screen>("slide");
  const [overview, setOverview] = useState(false);
  const [help, setHelp] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [idle, setIdle] = useState(false);
  const [typed, setTyped] = useState("");
  const [hint, setHint] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const typedTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const go = useCallback(
    (n: number) => {
      setScreen("slide");
      setIndex(Math.max(0, Math.min(total - 1, n)));
    },
    [total],
  );
  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);
  const fsChangedAt = useRef(0);

  const close = useCallback(() => {
    exitFullscreen();
    if (presentNav.fromSite) {
      presentNav.fromSite = false;
      router.back();
    } else router.push("/#pitches");
  }, [router]);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) exitFullscreen();
    else enterFullscreen();
  }, []);

  // Slide from the hash on load and on back/forward; hash follows the slide.
  useEffect(() => {
    const read = () => {
      const n = parseInt(window.location.hash.slice(1), 10);
      if (!Number.isNaN(n)) setIndex(Math.max(0, Math.min(total - 1, n - 1)));
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [total]);
  useEffect(() => {
    const hash = `#${index + 1}`;
    if (window.location.hash !== hash) history.replaceState(history.state, "", hash);
  }, [index]);

  // Own the page while presenting: no scroll behind it, focus on the deck, leave fullscreen on exit.
  useEffect(() => {
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    root.current?.focus();
    const onFs = () => {
      fsChangedAt.current = Date.now();
      setFullscreen(!!document.fullscreenElement);
    };
    setFullscreen(!!document.fullscreenElement);
    decksOpen++;
    document.addEventListener("fullscreenchange", onFs);
    // Opened by a direct link (no click to grant fullscreen): say how to get it.
    let t: ReturnType<typeof setTimeout> | undefined;
    if (!document.fullscreenElement && document.fullscreenEnabled) {
      setHint(true);
      t = setTimeout(() => setHint(false), 3500);
    }
    return () => {
      html.style.overflow = prevOverflow;
      document.removeEventListener("fullscreenchange", onFs);
      clearTimeout(t);
      // Leaving the deck (e.g. browser Back) leaves fullscreen too. Deferred, so React's
      // dev-mode unmount/remount doesn't drop the fullscreen the click just granted.
      decksOpen--;
      setTimeout(() => {
        if (decksOpen === 0) exitFullscreen();
      }, 0);
    };
  }, []);

  // Hide cursor and controls after a moment without the mouse moving.
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const wake = () => {
      setIdle(false);
      clearTimeout(t);
      t = setTimeout(() => setIdle(true), 2500);
    };
    wake();
    window.addEventListener("mousemove", wake);
    window.addEventListener("touchstart", wake);
    return () => {
      clearTimeout(t);
      window.removeEventListener("mousemove", wake);
      window.removeEventListener("touchstart", wake);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const k = e.key;
      let handled = true;

      if (/^[0-9]$/.test(k)) {
        clearTimeout(typedTimer.current);
        setTyped((s) => (s + k).slice(-3));
        typedTimer.current = setTimeout(() => setTyped(""), 2000);
      } else if (k === "Enter" && typed) {
        const n = parseInt(typed, 10);
        if (n >= 1) go(n - 1);
        setTyped("");
        setOverview(false);
      } else if (k === "Escape") {
        // The first Esc leaves fullscreen (the browser does that); only the next one closes things.
        if (document.fullscreenElement) exitFullscreen();
        else if (Date.now() - fsChangedAt.current < 400) {
          /* this Esc just left fullscreen */
        } else if (help) setHelp(false);
        else if (overview) setOverview(false);
        else if (screen !== "slide") setScreen("slide");
        else if (showNotes) setShowNotes(false);
        else close();
      } else if (k === "?") setHelp((h) => !h);
      else if (overview && (k === "ArrowRight" || k === "ArrowDown")) go(index + (k === "ArrowDown" ? 3 : 1));
      else if (overview && (k === "ArrowLeft" || k === "ArrowUp")) go(index - (k === "ArrowUp" ? 3 : 1));
      else if (overview && k === "Enter") setOverview(false);
      else if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter", "n", "N"].includes(k)) next();
      else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace", "p", "P"].includes(k)) prev();
      else if (k === "Home") go(0);
      else if (k === "End") go(total - 1);
      else if (k === "f" || k === "F") toggleFullscreen();
      else if (k === "o" || k === "O" || k === "g" || k === "G") setOverview((o) => !o);
      else if (k === "s" || k === "S") setShowNotes((n) => !n);
      else if (k === "b" || k === "B" || k === ".") setScreen((s) => (s === "black" ? "slide" : "black"));
      else if (k === "w" || k === "W" || k === ",") setScreen((s) => (s === "white" ? "slide" : "white"));
      else handled = false;

      if (handled) e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, go, help, index, next, overview, prev, screen, showNotes, toggleFullscreen, total, typed]);

  const onStageClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a,button") || window.getSelection()?.toString()) return;
    if (screen !== "slide") return setScreen("slide");
    const { left, width } = e.currentTarget.getBoundingClientRect();
    if (e.clientX - left < width * 0.3) prev();
    else next();
  };

  const note = notes[index];
  const chrome = `transition-opacity duration-300 ${idle && !overview && !help ? "pointer-events-none opacity-0" : "opacity-100"}`;
  const btn =
    "grid h-8 min-w-8 place-items-center rounded-lg px-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40 disabled:hover:bg-transparent";

  return (
    <div
      ref={root}
      tabIndex={-1}
      role="region"
      aria-roledescription="slide deck"
      aria-label={title}
      className={`fixed inset-0 z-50 flex flex-col bg-background text-foreground outline-none ${idle && fullscreen ? "cursor-none" : ""}`}
    >
      {/* Stage: letterboxes the 16:9 frame inside whatever space is left. */}
      <div
        className="relative grid min-h-0 flex-1 place-items-center overflow-hidden [container-type:size]"
        onClick={onStageClick}
        onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
        onTouchEnd={(e) => {
          const s = touch.current;
          touch.current = null;
          if (!s) return;
          const dx = e.changedTouches[0].clientX - s.x;
          const dy = e.changedTouches[0].clientY - s.y;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            e.preventDefault(); // no synthetic click after a swipe
            if (dx < 0) next();
            else prev();
          }
        }}
      >
        <div className="relative aspect-video w-[min(100cqw,calc(100cqh*16/9))] [container-type:inline-size]">
          {slides.map((s, i) => (
            <section
              key={i}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${total}`}
              aria-hidden={i !== index}
              inert={i !== index}
              className={`absolute inset-0 transition-opacity duration-300 ease-out motion-reduce:transition-none ${
                i === index ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              {s}
            </section>
          ))}
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[0.25cqw] bg-muted">
            <div
              className="h-full bg-[var(--deck-accent)] transition-[width] duration-300 ease-out"
              style={{ width: `${((index + 1) / total) * 100}%` }}
            />
          </div>
        </div>

        {screen !== "slide" && (
          <div aria-hidden className={`absolute inset-0 z-10 ${screen === "black" ? "bg-black" : "bg-white"}`} />
        )}
      </div>

      {showNotes && (
        <aside aria-label="Speaker notes" className="max-h-[30dvh] flex-none overflow-y-auto border-t border-separator px-6 py-4 whitespace-pre-line text-muted-foreground">
          {note ?? "No notes for this slide."}
        </aside>
      )}

      {/* Controls: fade out while idle, back on mouse move. */}
      <div className={`absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-4 p-3 ${chrome}`}>
        <button type="button" className={btn} onClick={close} aria-label="Exit presentation">
          ✕
        </button>
        <p className="truncate text-muted-foreground">{title}</p>
        <button type="button" className={btn} onClick={() => setHelp(true)} aria-label="Keyboard shortcuts">
          ?
        </button>
      </div>
      <div className={`absolute inset-x-0 bottom-0 z-20 flex items-center justify-center gap-1 p-3 ${showNotes ? "hidden" : ""} ${chrome}`}>
        <div className="flex items-center gap-1 rounded-xl bg-background/80 p-1 shadow-surface backdrop-blur">
          <button type="button" className={btn} onClick={prev} disabled={index === 0} aria-label="Previous slide">
            ←
          </button>
          <p className="tnum min-w-14 text-center text-muted-foreground" aria-live="polite">
            {index + 1} / {total}
          </p>
          <button type="button" className={btn} onClick={next} disabled={index === total - 1} aria-label="Next slide">
            →
          </button>
          <span aria-hidden className="mx-1 h-4 w-px bg-separator" />
          <button type="button" className={btn} onClick={() => setOverview((o) => !o)} aria-label="Slide overview">
            ▦
          </button>
          <button type="button" className={btn} onClick={() => setShowNotes((n) => !n)} aria-label="Speaker notes">
            ≡
          </button>
          <button type="button" className={btn} onClick={toggleFullscreen} aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"}>
            {fullscreen ? "⤡" : "⤢"}
          </button>
        </div>
      </div>

      {typed && (
        <p className="tnum absolute right-4 bottom-16 z-30 rounded-lg bg-muted px-3 py-1.5 text-foreground">Go to {typed} ↵</p>
      )}

      {hint && (
        <p className="absolute top-14 left-1/2 z-30 -translate-x-1/2 rounded-lg bg-muted px-3 py-1.5 text-muted-foreground">
          Press <kbd className="text-foreground">F</kbd> for fullscreen · <kbd className="text-foreground">?</kbd> for shortcuts
        </p>
      )}

      {overview && (
        <div className="absolute inset-0 z-40 overflow-y-auto bg-background/95 p-6 pt-16 backdrop-blur" aria-label="Slide overview">
          <ol className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-3">
            {slides.map((s, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => {
                    go(i);
                    setOverview(false);
                  }}
                  aria-label={`Slide ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                  className={`relative block aspect-video w-full overflow-hidden rounded-lg text-left shadow-surface [container-type:inline-size] ${
                    i === index ? "ring-2 ring-[var(--deck-accent)]" : "hover:[box-shadow:var(--shadow-border-hover)]"
                  }`}
                >
                  <span inert className="pointer-events-none absolute inset-0 block">
                    {s}
                  </span>
                  <span className="tnum absolute bottom-1 left-2 text-[10px] text-muted-foreground">{i + 1}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}

      {help && (
        <div className="absolute inset-0 z-50 grid place-items-center bg-background/90 p-6 backdrop-blur" onClick={() => setHelp(false)}>
          <div role="dialog" aria-label="Keyboard shortcuts" className="w-full max-w-md rounded-xl bg-background p-5 shadow-surface" onClick={(e) => e.stopPropagation()}>
            <p className="mb-3 text-foreground">Keyboard shortcuts</p>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
              {SHORTCUTS.map(([keys, what]) => (
                <div key={what} className="contents">
                  <dt className="text-foreground">{keys}</dt>
                  <dd className="text-muted-foreground">{what}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
