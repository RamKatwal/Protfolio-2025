// Server component: renders the contribution graph ourselves (no injected SVG).
type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

const API = "https://github-contributions-api.jogruber.de/v4";

// Zinc ramp from --color-muted (empty) to --color-foreground (busiest).
const LEVEL_BG = [
  "var(--color-muted)",
  "color-mix(in oklab, var(--color-foreground) 30%, var(--color-muted))",
  "color-mix(in oklab, var(--color-foreground) 55%, var(--color-muted))",
  "color-mix(in oklab, var(--color-foreground) 80%, var(--color-muted))",
  "var(--color-foreground)",
];

const monthFmt = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const dayFmt = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

async function getContributions(username: string): Promise<{ days: Day[]; total: number } | null> {
  try {
    const res = await fetch(`${API}/${username}?y=last`, { next: { revalidate: 60 * 60 * 24 } });
    if (!res.ok) return null;
    const json = (await res.json()) as { total: { lastYear: number }; contributions: Day[] };
    return { days: json.contributions, total: json.total.lastYear };
  } catch {
    return null;
  }
}

/** Split days into Sunday-first weeks, padding the first week. */
function toWeeks(days: Day[]) {
  const weeks: (Day | null)[][] = [];
  const firstDow = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  let week: (Day | null)[] = Array(firstDow).fill(null);
  for (const d of days) {
    week.push(d);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) weeks.push(week);
  return weeks;
}

/** A month label sits on the first week that contains the 1st of that month. */
function monthLabels(weeks: (Day | null)[][]) {
  return weeks.map((w, i) => {
    const first = w.find((d) => d && d.date.endsWith("-01"));
    if (!first || i === 0) return null;
    return monthFmt.format(new Date(`${first.date}T00:00:00Z`));
  });
}

export default async function GitHubContributions({ username }: { username: string }) {
  const data = await getContributions(username);
  if (!data || data.days.length === 0) {
    return <p className="text-muted-foreground">Couldn&apos;t load contributions right now.</p>;
  }

  const weeks = toWeeks(data.days);
  const labels = monthLabels(weeks);

  return (
    <figure>
      <div className="no-scrollbar overflow-x-auto">
        <div className="inline-grid grid-cols-[max-content_auto] gap-x-2 text-muted-foreground">
          <span />
          <div className="flex gap-[3px]" aria-hidden>
            {labels.map((l, i) => (
              <span key={i} className="w-2.5 overflow-visible whitespace-nowrap">{l}</span>
            ))}
          </div>
          <div className="grid grid-rows-7 gap-[3px] text-[10px] leading-[10px]" aria-hidden>
            {["", "Mon", "", "Wed", "", "Fri", ""].map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
          <div className="flex gap-[3px]" role="img" aria-label={`${data.total} contributions in the last year`}>
            {weeks.map((w, i) => (
              <div key={i} className="grid grid-rows-7 gap-[3px]">
                {Array.from({ length: 7 }).map((_, j) => {
                  const d = w[j];
                  return d ? (
                    <span
                      key={j}
                      title={`${d.count} on ${dayFmt.format(new Date(`${d.date}T00:00:00Z`))}`}
                      className="size-2.5 rounded-[2px]"
                      style={{ background: LEVEL_BG[d.level] }}
                    />
                  ) : (
                    <span key={j} className="size-2.5" />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-5 text-muted-foreground">
        {data.total} contributions in the last year.
      </figcaption>
    </figure>
  );
}
