import { ExternalLink } from "@/components/site/ExternalLink";
import { ContributionGraph } from "./ContributionGraph";
import { getRecentRepos } from "@/lib/github";
import { formatDate } from "@/lib/format";

// GitHub's own language colours, so the dots read the same as on github.com.
const LANG: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Svelte: "#ff3e00",
  HTML: "#e34c26",
  CSS: "#663399",
  Python: "#3572A5",
  Dart: "#00B4AB",
  Astro: "#ff5a03",
};

const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

/** "today", "yesterday", "3 days ago", "2 weeks ago", "5 months ago". */
function ago(iso: string) {
  const days = Math.round((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days < 7) return rtf.format(-days, "day");
  if (days < 30) return rtf.format(-Math.round(days / 7), "week");
  if (days < 365) return rtf.format(-Math.round(days / 30), "month");
  return rtf.format(-Math.round(days / 365), "year");
}

export async function LatestWork({ username }: { username: string }) {
  const repos = await getRecentRepos(username);

  return (
    <div>
      <div data-reveal className="rounded-xl p-3 shadow-surface">
        <ContributionGraph username={username} />
      </div>
      {repos?.length ? (
        <ul className="mt-8 border-t border-separator">
          {repos.map((r, i) => (
            <li
              key={r.name}
              data-reveal
              style={{ "--i": i } as React.CSSProperties}
              className="press-soft group relative isolate grid grid-cols-[1fr_max-content] items-baseline gap-x-4 border-b border-separator py-3"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-[-0.75rem] inset-y-1 -z-10 rounded-lg bg-muted/50 opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100"
              />
              <span className="min-w-0">
                <ExternalLink href={r.html_url} className="text-foreground outline-none after:!absolute after:!inset-0 after:!m-0 after:!size-auto after:!bg-transparent after:![mask:none] focus-visible:after:!outline-2 focus-visible:after:!outline-blue">
                  <span className="link-draw">{r.name}</span>
                </ExternalLink>
                {r.description && <span className="block truncate text-muted-foreground">{r.description}</span>}
              </span>
              <span className="flex items-center gap-3 text-muted-foreground">
                {r.language && (
                  <span className="hidden items-center gap-1.5 sm:inline-flex">
                    <span aria-hidden className="size-2 rounded-full" style={{ background: LANG[r.language] ?? "var(--color-muted-foreground)" }} />
                    {r.language}
                  </span>
                )}
                <time dateTime={r.pushed_at} title={formatDate(r.pushed_at)} className="tnum">
                  {ago(r.pushed_at)}
                </time>
                <span aria-hidden className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground">↗</span>
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
