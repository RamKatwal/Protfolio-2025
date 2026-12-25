import Image from "next/image";
import { ChevronDown } from "lucide-react";
import experience from "@/data/experience.json";
import { formatList, formatMonth } from "@/lib/format";
import { done } from "@/lib/todo";

type Job = {
  company: string;
  role: string;
  startDate: string;
  endDate: string | null;
  logo: string | null;
  points: string[];
  tools?: string[];
};

/** Whole months from "2025-05" to "2025-08" (inclusive of the start month), or to now. */
function months(start: string, end: string | null) {
  const [sy, sm] = start.split("-").map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split("-").map(Number) : [now.getUTCFullYear(), now.getUTCMonth() + 1];
  return Math.max(1, (ey - sy) * 12 + (em - sm) + 1);
}

function duration(m: number) {
  const y = Math.floor(m / 12);
  const r = m % 12;
  if (!y) return `${r} mo`;
  return r ? `${y}y ${r}m` : `${y} yr${y > 1 ? "s" : ""}`;
}

function Dates({ job }: { job: Job }) {
  return (
    <span className="tnum text-muted-foreground">
      <time dateTime={job.startDate}>
        <span className="sm:hidden">{job.startDate.slice(0, 4)}</span>
        <span className="hidden sm:inline">{formatMonth(job.startDate)}</span>
      </time>
      {" – "}
      {job.endDate ? (
        <time dateTime={job.endDate}>
          <span className="sm:hidden">{job.endDate.slice(0, 4)}</span>
          <span className="hidden sm:inline">{formatMonth(job.endDate)}</span>
        </time>
      ) : (
        <span className="text-foreground">Now</span>
      )}
    </span>
  );
}

function Mark({ job }: { job: Job }) {
  // A logo when there is one, otherwise the company's initial on the same tile.
  return (
    <span className="grid size-7 flex-none place-items-center rounded-lg bg-background shadow-surface dark:bg-zinc-100">
      {job.logo ? (
        <Image src={job.logo} alt="" width={32} height={32} sizes="16px" className="size-4 object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0" />
      ) : (
        <span aria-hidden className="text-[11px] text-muted-foreground dark:text-zinc-500">{job.company[0]}</span>
      )}
    </span>
  );
}

export function ExperienceList() {
  // Order comes from data/experience.json.
  const jobs = experience as Job[];
  return (
    <ol className="relative">
      {/* The rail. */}
      <span aria-hidden className="absolute bottom-3 start-[13.5px] top-3 w-px bg-separator" />
      {jobs.map((job, i) => {
        const points = done(job.points);
        const tools = done(job.tools);
        const hasMore = points.length > 0 || tools.length > 0;
        const current = !job.endDate;
        const head = (
          <>
            <Mark job={job} />
            <span className="min-w-0">
              <span className="flex flex-wrap items-center gap-x-2">
                <span className="text-foreground">{job.company}</span>
                {current && (
                  <span className="inline-flex items-center gap-1.5 text-[10px]/4 text-green">
                    <span aria-hidden className="live-dot !size-[5px]" />
                    Current
                  </span>
                )}
              </span>
              <span className="block text-muted-foreground">{job.role}</span>
            </span>
            <span className="flex flex-col items-end text-right">
              <Dates job={job} />
              <span className="tnum text-muted-foreground/70">{duration(months(job.startDate, job.endDate))}</span>
            </span>
            {hasMore ? (
              <ChevronDown aria-hidden className="mt-1 size-3 text-muted-foreground transition-transform duration-200 ease-out group-open:rotate-180 motion-reduce:transition-none" />
            ) : (
              <span aria-hidden />
            )}
          </>
        );
        const row = "grid grid-cols-[1.75rem_1fr_max-content_0.75rem] items-start gap-x-3";
        return (
          <li key={job.company} data-reveal style={{ "--i": i } as React.CSSProperties} className="relative not-first:mt-6">
            {hasMore ? (
              <details name="experience" open={i === jobs.findIndex((j) => done(j.points).length > 0)} className="group">
                <summary className={`${row} press-soft cursor-pointer list-none rounded-lg [&::-webkit-details-marker]:hidden`}>{head}</summary>
                <div className="prose mt-3 ps-10 [--gap:2.5]">
                  {points.length > 0 && (
                    <ul>
                      {points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                  {tools.length > 0 && <p>Tools: {formatList(tools)}.</p>}
                </div>
              </details>
            ) : (
              <div className={`${row} group`}>{head}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
