import type { ReactNode } from "react";
import Image from "next/image";
import { imageSize, publicFileExists } from "@/lib/case-studies";
import { BeforeAfter } from "./BeforeAfter";

/**
 * A small Markdown renderer for case studies: ## to #### headings, paragraphs,
 * - and 1. lists, tables, ``` code blocks, ![images](/path) alone on a line and
 * inline **bold**, *italic*, `code` and [links](url). Images render only once
 * the file exists in /public.
 *
 * On top of plain Markdown it recognises a few patterns the case studies share:
 * - "**Problem.** / **Choice.** / **Cost.**" paragraphs  → a labelled decision block
 * - a two-column table headed "| | In short |"            → an "at a glance" card grid
 * - a table headed "| Know | Believe | Still to measure |" → a status table with markers
 * - a list where every item starts with "**Lead.**"       → a list of titled rows
 */
export function Markdown({ source }: { source: string }) {
  return <>{parseBlocks(source)}</>;
}

const DECISION = /^\*\*(Problem|Choice|Cost)\.\*\*\s*/;
const BLOCK_START = /^(#{2,4}\s|```|!\[|[-*]\s|\d+\.\s|\|)/;

function parseBlocks(src: string): ReactNode[] {
  const lines = src.replace(/\r\n/g, "\n").split("\n");
  const out: ReactNode[] = [];
  let i = 0;
  let key = 0;

  /** Read one paragraph starting at line i (joins soft-wrapped lines). */
  const readPara = () => {
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !BLOCK_START.test(lines[i].trim())) para.push(lines[i++].trim());
    return para.join(" ");
  };
  const skipBlank = () => {
    while (i < lines.length && !lines[i].trim()) i++;
  };
  const nextIsPara = () => i < lines.length && !!lines[i].trim() && !BLOCK_START.test(lines[i].trim());

  while (i < lines.length) {
    const t = lines[i].trim();

    if (!t) {
      i++;
      continue;
    }

    if (t.startsWith("```")) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) code.push(lines[i++]);
      i++;
      out.push(
        <pre key={key++} className="no-scrollbar overflow-x-auto rounded-md bg-muted px-4 py-4 text-foreground">
          <code>{code.join("\n")}</code>
        </pre>,
      );
      continue;
    }

    const h = /^(#{2,4})\s+(.*)$/.exec(t);
    if (h) {
      const cls = "pt-5 text-foreground";
      out.push(
        h[1].length === 2 ? (
          <h2 key={key++} className={cls}>{inline(h[2])}</h2>
        ) : (
          <h3 key={key++} className={cls}>{inline(h[2])}</h3>
        ),
      );
      i++;
      continue;
    }

    const img = /^!\[(.*?)\]\((.*?)\)$/.exec(t);
    if (img) {
      i++;
      const [, alt, src] = img;
      if (!publicFileExists(src)) continue;
      out.push(<Figure key={key++} src={src} alt={alt} />);
      continue;
    }

    if (t.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const r = lines[i++].trim();
        if (/^\|[\s|:-]+\|$/.test(r)) continue; // separator row
        rows.push(r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
      }
      out.push(<Table key={key++} rows={rows} />);
      continue;
    }

    if (/^[-*]\s+/.test(t) || /^\d+\.\s+/.test(t)) {
      const ordered = /^\d+\./.test(t);
      const re = ordered ? /^\d+\.\s+/ : /^[-*]\s+/;
      const items: string[] = [];
      while (i < lines.length && re.test(lines[i].trim())) items.push(lines[i++].trim().replace(re, ""));
      out.push(<List key={key++} items={items} ordered={ordered} />);
      continue;
    }

    // Problem / Choice / Cost: gather the run of labelled paragraphs into one block.
    // Plain paragraphs after Problem or Choice belong to that row; a plain one after Cost ends the block.
    if (DECISION.test(t)) {
      const rows: { label: string; paras: string[] }[] = [];
      while (nextIsPara()) {
        const start = i;
        const para = readPara();
        const m = DECISION.exec(para);
        if (m) rows.push({ label: m[1], paras: [para.slice(m[0].length)] });
        else if (rows.length && rows[rows.length - 1].label !== "Cost") rows[rows.length - 1].paras.push(para);
        else {
          i = start;
          break;
        }
        skipBlank();
      }
      out.push(<Decision key={key++} rows={rows} />);
      continue;
    }

    out.push(<p key={key++} className="text-pretty">{inline(readPara())}</p>);
  }
  return out;
}

/* ───────────────────────── Blocks ───────────────────────── */

function Figure({ src, alt }: { src: string; alt: string }) {
  const { width, height } = imageSize(src);
  // Stacked "before / after" exports get a toggle.
  if (/before-after/.test(src)) {
    return (
      <figure className="cs-figure cs-wide reveal !mt-10">
        <BeforeAfter src={src} alt={alt} width={width} height={height} />
        {alt && <figcaption className="mt-3 max-w-[65ch] text-pretty">{alt}</figcaption>}
      </figure>
    );
  }
  return (
    <figure className="cs-figure cs-wide reveal !mt-10">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        data-zoom
        data-caption={alt}
        data-width={width}
        data-height={height}
        className="group relative block cursor-zoom-in overflow-hidden rounded-md border border-separator bg-white after:hidden"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(min-width: 1280px) 56rem, (min-width: 1024px) 70vw, 95vw"
          className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.01] motion-reduce:transition-none"
        />
        <span
          aria-hidden
          className="absolute right-2 top-2 rounded-sm border border-separator bg-background/90 px-1.5 py-0.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          ⤢ Zoom
        </span>
        <span className="sr-only">Open full size</span>
      </a>
      {alt && <figcaption className="mt-3 max-w-[65ch] text-pretty">{alt}</figcaption>}
    </figure>
  );
}



function Decision({ rows }: { rows: { label: string; paras: string[] }[] }) {
  return (
    <div className="cs-decision reveal !mt-8 overflow-hidden rounded-md border border-separator">
      {rows.map((r, n) => {
        const choice = r.label === "Choice";
        return (
          <div
            key={n}
            className={`grid grid-cols-1 gap-x-6 gap-y-1 px-4 py-4 sm:grid-cols-[9ch_1fr] ${n ? "border-t border-separator" : ""} ${choice ? "bg-[color-mix(in_oklab,var(--a)_5%,transparent)]" : ""}`}
          >
            <p className={`flex items-center gap-2 self-start ${choice ? "text-[var(--a)]" : "text-muted-foreground"}`}>
              <span
                aria-hidden
                className={`size-1.5 shrink-0 rounded-full ${choice ? "bg-[var(--a)]" : "border border-current"}`}
              />
              {r.label}
            </p>
            <div className="flex max-w-[68ch] flex-col gap-3">
              {r.paras.map((p, m) => (
                <p key={m} className={`text-pretty ${choice ? "text-foreground" : ""}`}>{inline(p)}</p>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

const strip = (s: string) => s.replace(/^\*\*(.*)\*\*$/, "$1");

function Table({ rows }: { rows: string[][] }) {
  const [head, ...body] = rows;
  if (!head) return null;

  // First version → Final version (→ Why): each row reads as a change.
  if (head.length >= 2 && /^first version$/i.test(head[0]) && /^final version$/i.test(head[1])) {
    return (
      <ol className="cs-wide reveal !gap-0 overflow-hidden rounded-md border border-separator">
        <li className="hidden grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1fr)_minmax(0,1.2fr)] gap-x-4 bg-muted/40 px-4 py-2.5 !pl-4 text-foreground before:!content-none md:grid">
          <span>{head[0]}</span>
          <span aria-hidden />
          <span>{head[1]}</span>
          {head[2] && <span>{head[2]}</span>}
        </li>
        {body.map(([from, to, why], n) => (
          <li
            key={n}
            className={`grid grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1fr)] gap-x-4 gap-y-2 border-separator px-4 py-3 !pl-4 transition-colors before:!content-none hover:bg-muted/30 md:grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1fr)_minmax(0,1.2fr)] ${n ? "border-t" : "md:border-t"}`}
          >
            <span className="text-pretty"><span className="sr-only">{head[0]}: </span>{inline(from)}</span>
            <span aria-hidden className="text-[var(--a)]">→</span>
            <span className="text-pretty text-foreground"><span className="sr-only">{head[1]}: </span>{inline(to)}</span>
            {why && (
              <span className="col-span-3 text-pretty md:col-span-1">
                <span className="sr-only">{head[2] ?? "Why"}: </span>
                {inline(why)}
              </span>
            )}
          </li>
        ))}
      </ol>
    );
  }

  // At a glance: | | In short |
  if (head.length === 2 && !head[0] && /in short/i.test(head[1])) {
    return (
      <dl className="cs-wide reveal grid grid-cols-1 overflow-hidden rounded-md border border-separator sm:grid-cols-2">
        {body.map(([label, value], n) => (
          <div
            key={n}
            className={`flex flex-col gap-2 p-4 ${n ? "border-t border-separator" : ""} ${n === 1 ? "sm:border-t-0" : ""} ${n % 2 ? "sm:border-l" : ""}`}
          >
            <dt className="flex items-center gap-2 text-muted-foreground">
              <span aria-hidden className="tabular-nums text-[var(--a)]">{String(n + 1).padStart(2, "0")}</span>
              {strip(label)}
            </dt>
            <dd className="text-pretty text-foreground">{inline(value)}</dd>
          </div>
        ))}
      </dl>
    );
  }

  // Know / Believe / Still to measure
  if (head.length === 3 && /^know$/i.test(head[0])) {
    const marks = [
      <span key="k" aria-hidden className="size-2 shrink-0 rounded-full bg-[var(--a)]" />,
      <span key="b" aria-hidden className="size-2 shrink-0 rounded-full border border-[var(--a)] bg-[linear-gradient(90deg,var(--a)_50%,transparent_50%)]" />,
      <span key="m" aria-hidden className="size-2 shrink-0 rounded-full border border-dashed border-muted-foreground" />,
    ];
    const Head = ({ n }: { n: number }) => (
      <span className="flex items-center gap-2">
        {marks[n]}
        {head[n]}
      </span>
    );
    return (
      <div className="cs-wide reveal">
        <table className="hidden w-full table-fixed border-separate border-spacing-0 overflow-hidden rounded-md border border-separator text-left md:table">
          <thead>
            <tr>
              {head.map((_, n) => (
                <th key={n} scope="col" className={`bg-muted/40 px-4 py-3 font-normal text-foreground ${n ? "border-l border-separator" : ""}`}>
                  <Head n={n} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {body.map((r, n) => (
              <tr key={n}>
                {r.map((c, m) => (
                  <td key={m} className={`border-t border-separator px-4 py-3 align-top text-pretty ${m ? "border-l" : "text-foreground"}`}>{inline(c)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <ol className="flex flex-col gap-3 md:hidden">
          {body.map((r, n) => (
            <li key={n} className="flex flex-col gap-3 rounded-md border border-separator p-4 !pl-4 before:!content-none">
              {r.map((c, m) => (
                <div key={m} className="flex flex-col gap-1">
                  <span className="text-muted-foreground"><Head n={m} /></span>
                  <span className={m ? "" : "text-foreground"}>{inline(c)}</span>
                </div>
              ))}
            </li>
          ))}
        </ol>
      </div>
    );
  }

  // Any other table. A blank first header means the first column labels the rows.
  const rowHeads = !head[0];
  return (
    <div className="no-scrollbar reveal overflow-x-auto rounded-md border border-separator">
      <table className="w-full min-w-[32rem] text-left">
        <thead>
          <tr>
            {head.map((c, n) => (
              <th key={n} scope="col" className="bg-muted/40 px-4 py-2.5 font-normal text-foreground">{inline(c)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((r, n) => (
            <tr key={n} className="transition-colors hover:bg-muted/30">
              {r.map((c, m) =>
                m === 0 && rowHeads ? (
                  <th key={m} scope="row" className="border-t border-separator px-4 py-2.5 text-left align-top font-normal text-foreground">{inline(strip(c))}</th>
                ) : (
                  <td key={m} className={`border-t border-separator px-4 py-2.5 align-top text-pretty ${m === 0 ? "text-foreground" : ""}`}>{inline(c)}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function List({ items, ordered }: { items: string[]; ordered: boolean }) {
  // Every item opens with "**Lead.**": render as titled rows.
  const leads = items.map((it) => /^\*\*(.+?)\*\*\s*(.*)$/.exec(it));
  if (!ordered && items.length > 1 && leads.every(Boolean)) {
    return (
      <ul className="cs-leads cs-wide reveal !gap-0 border-t border-separator">
        {leads.map((m, n) => (
          <li key={n} className="grid grid-cols-1 gap-x-6 gap-y-1 border-b border-separator py-3 !pl-0 before:!content-none sm:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]">
            <span className="text-foreground">{inline(m![1].replace(/\.$/, ""))}</span>
            <span className="text-pretty">{inline(m![2])}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (ordered) {
    return (
      <ol className="gap-4">
        {items.map((it, n) => (
          <li key={n} className="grid grid-cols-[3ch_1fr] items-baseline gap-x-3 !pl-0 before:!content-none">
            <span aria-hidden className="tabular-nums text-[var(--a)]">{String(n + 1).padStart(2, "0")}</span>
            <span className="text-pretty">{inline(it)}</span>
          </li>
        ))}
      </ol>
    );
  }
  return <ul>{items.map((it, n) => <li key={n} className="text-pretty">{inline(it)}</li>)}</ul>;
}

/* ───────────────────────── Inline ───────────────────────── */

export function inline(text: string): ReactNode[] {
  const re = /(\*\*(.+?)\*\*|\*(.+?)\*|`(.+?)`|\[(.+?)\]\((.+?)\))/g;
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[2]) out.push(<strong key={k++}>{m[2]}</strong>);
    else if (m[3]) out.push(<em key={k++}>{m[3]}</em>);
    else if (m[4]) out.push(<code key={k++} className="text-foreground">{m[4]}</code>);
    else if (m[5]) {
      const external = /^https?:/.test(m[6]);
      out.push(
        <a key={k++} href={m[6]} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {m[5]}
        </a>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
