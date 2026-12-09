import type { Contributions } from "@/lib/github";

const SIZE = 10;
const PITCH = 13;
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const COLORS = ["fill-muted", "fill-green/20", "fill-green/40", "fill-green/70", "fill-green"];
const dateFmt = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export function ContributionGraph({ data, href, caption }: { data: Contributions; href: string; caption: string }) {
  // Align columns to Sunday-start weeks so each column is one calendar week.
  const start = new Date(`${data.days[0].date}T00:00:00Z`);
  const firstSunday = start.getTime() - start.getUTCDay() * 24 * 60 * 60 * 1000;

  const cells = data.days.map((day) => {
    const date = new Date(`${day.date}T00:00:00Z`);
    return {
      ...day,
      x: Math.floor((date.getTime() - firstSunday) / WEEK_MS) * PITCH,
      y: date.getUTCDay() * PITCH,
      label: `${day.count} ${day.count === 1 ? "contribution" : "contributions"} on ${dateFmt.format(date)}`,
    };
  });
  const width = cells.at(-1)!.x + SIZE;

  return (
    <figure>
      <figcaption className="mb-2.5 text-muted-foreground">{caption}</figcaption>
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${caption} (opens in new tab)`} className="block">
        <svg viewBox={`0 0 ${width} ${7 * PITCH - 3}`} role="img" aria-label={caption} className="h-auto w-full">
          {cells.map((d) => (
            <rect key={d.date} x={d.x} y={d.y} width={SIZE} height={SIZE} rx="2" className={COLORS[d.level]}>
              <title>{d.label}</title>
            </rect>
          ))}
        </svg>
      </a>
    </figure>
  );
}
