import Image from "next/image";
import { ChevronDown, CornerDownRight } from "lucide-react";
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

export function ExperienceList() {
  // Order comes from data/experience.json.
  const jobs = experience as Job[];
  return (
    <div>
      {jobs.map((job, i) => (
        <details key={job.company} name="accordion" open={i === 0} className="group not-first:mt-5">
          <summary className="grid cursor-pointer list-none grid-cols-[1fr_max-content_0.625rem] items-start gap-x-4 [&::-webkit-details-marker]:hidden">
            <span>
              <span className="flex items-center gap-2">
                {job.logo ? (
                  <Image src={job.logo} alt="" width={16} height={20} sizes="16px" className="h-5 w-4 object-contain grayscale" />
                ) : (
                  <span aria-hidden className="h-5 w-4" />
                )}
                {job.company}
              </span>
              <span className="flex items-center gap-2 text-muted-foreground">
                <CornerDownRight aria-hidden className="size-4" />
                {job.role}
              </span>
            </span>
            <span className="text-muted-foreground">
              <time dateTime={job.startDate}>
                <span className="sm:hidden">{job.startDate.slice(0, 4)}</span>
                <span className="hidden sm:inline">{formatMonth(job.startDate)}</span>
              </time>
              –
              {job.endDate ? (
                <time dateTime={job.endDate}>
                  <span className="sm:hidden">{job.endDate.slice(0, 4)}</span>
                  <span className="hidden sm:inline">{formatMonth(job.endDate)}</span>
                </time>
              ) : (
                "Now"
              )}
            </span>
            <ChevronDown aria-hidden className="mt-[0.3rem] size-2.5 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none" />
          </summary>
          <div className="prose mt-2.5 ps-6 [--gap:2.5]">
            {done(job.points).length > 0 && (
              <ul>
                {done(job.points).map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
            {done(job.tools).length > 0 && <p>Tools: {formatList(done(job.tools))}.</p>}
          </div>
        </details>
      ))}
    </div>
  );
}
