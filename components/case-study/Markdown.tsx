import type { ReactNode } from "react";
import Image from "next/image";
import { publicFileExists } from "@/lib/case-studies";

/**
 * A small Markdown renderer for case studies: ## headings, paragraphs,
 * - and 1. lists, ``` code blocks, ![images](/path) and inline
 * **bold**, *italic*, `code` and [links](url). Images render only
 * once the file exists in /public.
 */
export function Markdown({ source }: { source: string }) {
  return <>{parseBlocks(source)}</>;
}

function parseBlocks(src: string): ReactNode[] {
  const lines = src.replace(/\r\n/g, "\n").split("\n");
  const out: ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];
    const t = line.trim();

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
        <pre key={key++} className="no-scrollbar overflow-x-auto bg-muted px-3 py-4 text-foreground">
          <code>{code.join("\n")}</code>
        </pre>,
      );
      continue;
    }

    const h = /^(#{2,4})\s+(.*)$/.exec(t);
    if (h) {
      const level = h[1].length;
      const cls = "pt-5 text-foreground";
      out.push(
        level === 2 ? (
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
      out.push(
        <figure key={key++} className="mt-10">
          <a href={src} target="_blank" rel="noopener noreferrer" className="block after:hidden">
            <Image src={src} alt={alt} width={1600} height={975} sizes="(min-width: 1024px) 65ch, 90vw" className="h-auto w-full rounded-sm border border-separator" />
            <span className="sr-only">Open full size (opens in new tab)</span>
          </a>
          {alt && <figcaption className="mt-2 text-pretty">{alt}</figcaption>}
        </figure>,
      );
      continue;
    }

    if (t.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const r = lines[i++].trim();
        if (/^\|[\s|:-]+\|$/.test(r)) continue; // separator row
        rows.push(r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
      }
      const [head, ...body] = rows;
      out.push(
        <div key={key++} className="no-scrollbar overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr>{head.map((c, n) => <th key={n} className="border-b border-separator py-2 pr-4 font-medium text-foreground">{inline(c)}</th>)}</tr>
            </thead>
            <tbody>
              {body.map((r, n) => (
                <tr key={n}>{r.map((c, m) => <td key={m} className="border-b border-separator py-2 pr-4 align-top">{inline(c)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    if (/^[-*]\s+/.test(t) || /^\d+\.\s+/.test(t)) {
      const ordered = /^\d+\./.test(t);
      const re = ordered ? /^\d+\.\s+/ : /^[-*]\s+/;
      const items: string[] = [];
      while (i < lines.length && re.test(lines[i].trim())) items.push(lines[i++].trim().replace(re, ""));
      if (ordered) {
        out.push(
          <ol key={key++} className="gap-4">
            {items.map((it, n) => (
              <li key={n} className="grid grid-cols-[2ch_1fr] gap-x-3 pl-0 before:content-none">
                <span aria-hidden className="tabular-nums text-muted-foreground">{String(n + 1).padStart(2, "0")}</span>
                <span>{inline(it)}</span>
              </li>
            ))}
          </ol>,
        );
      } else {
        out.push(<ul key={key++}>{items.map((it, n) => <li key={n}>{inline(it)}</li>)}</ul>);
      }
      continue;
    }

    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,4}\s|```|!\[|[-*]\s|\d+\.\s|\|)/.test(lines[i].trim())) {
      para.push(lines[i++].trim());
    }
    out.push(<p key={key++} className="text-pretty">{inline(para.join(" "))}</p>);
  }
  return out;
}

function inline(text: string): ReactNode[] {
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
