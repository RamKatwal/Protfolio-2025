import type { ReactNode } from "react";
import { inline } from "@/components/case-study/Markdown";

/**
 * Renders one slide's Markdown. Sizes are in container units (cqw) so a slide
 * looks the same in the page frame and in fullscreen.
 *
 * - `# Title`        → big title (a slide with only a title is centred, like a cover)
 * - `## Heading`     → slide heading
 * - `### Kicker`     → small label above the heading
 * - `> 3.2M users`   → big statement / number
 * - `- item`         → bullets
 * - `![alt](/img)`   → image alone on a line
 * - anything else    → paragraph, with **bold**, *italic*, `code`, [links](url)
 * - `Note: …`        → speaker notes, not shown on the slide
 */
export function Slide({ source }: { source: string }) {
  const lines = source.split("\n");
  const notesAt = lines.findIndex((l) => /^Note:/i.test(l.trim()));
  const body = notesAt === -1 ? lines : lines.slice(0, notesAt);

  const out: ReactNode[] = [];
  let bullets: string[] = [];
  let para: string[] = [];
  let k = 0;

  const flush = () => {
    if (para.length) {
      out.push(
        <p key={k++} className="max-w-[60ch] text-[1.9cqw]/[1.5] text-muted-foreground">
          {inline(para.join(" "))}
        </p>,
      );
      para = [];
    }
    if (bullets.length) {
      out.push(
        <ul key={k++} className="space-y-[1cqw] text-[1.9cqw]/[1.45]">
          {bullets.map((b, i) => (
            <li key={i} className="flex gap-[1.2cqw]">
              <span aria-hidden className="text-[var(--deck-accent)]">—</span>
              <span>{inline(b)}</span>
            </li>
          ))}
        </ul>,
      );
      bullets = [];
    }
  };

  for (const raw of body) {
    const t = raw.trim();
    if (!t) {
      flush();
      continue;
    }
    let m: RegExpExecArray | null;
    if ((m = /^- (.*)$/.exec(t))) {
      if (para.length) flush();
      bullets.push(m[1]);
      continue;
    }
    flush();
    if ((m = /^# (.*)$/.exec(t))) {
      out.push(<h1 key={k++} className="text-[5.2cqw]/[1.05] font-medium tracking-tight text-balance">{inline(m[1])}</h1>);
    } else if ((m = /^## (.*)$/.exec(t))) {
      out.push(<h2 key={k++} className="text-[3.4cqw]/[1.15] font-medium tracking-tight text-balance">{inline(m[1])}</h2>);
    } else if ((m = /^### (.*)$/.exec(t))) {
      out.push(<p key={k++} className="text-[1.4cqw] uppercase tracking-widest text-[var(--deck-accent)]">{inline(m[1])}</p>);
    } else if ((m = /^> ?(.*)$/.exec(t))) {
      out.push(<p key={k++} className="text-[6cqw]/[1] font-medium tracking-tight text-[var(--deck-accent)]">{inline(m[1])}</p>);
    } else if ((m = /^!\[(.*?)\]\((.+?)\)$/.exec(t))) {
      // eslint-disable-next-line @next/next/no-img-element -- slide images are sized by the slide, not known up front
      out.push(<img key={k++} src={m[2]} alt={m[1]} className="max-h-[45cqw] min-h-0 w-auto rounded-[0.8cqw] object-contain" />);
    } else {
      para.push(t);
    }
  }
  flush();

  const cover = body.filter((l) => l.trim()).every((l) => /^(# |### )/.test(l.trim()));
  return (
    <div className={`flex size-full flex-col gap-[2cqw] p-[6cqw] ${cover ? "items-center justify-center text-center" : "justify-center"}`}>
      {out}
    </div>
  );
}

/** Speaker notes from a slide (text after `Note:`), for presenter use later. */
export function slideNotes(source: string): string | null {
  const m = /^Note:\s*([\s\S]*)$/im.exec(source);
  return m ? m[1].trim() : null;
}
