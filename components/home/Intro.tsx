import Image from "next/image";
import Link from "next/link";
import site from "@/data/site.json";
import { isTodo } from "@/lib/todo";
import { LiveClock } from "./LiveClock";

export type IntroStats = { label: string; value: number | string }[];

/** Each word gets its own stagger step, so the line settles in from left to right. */
function Words({ text, from }: { text: string; from: number }) {
  return text.split(" ").map((w, i) => (
    <span key={i} className="enter inline-block" style={{ "--i": from + i } as React.CSSProperties}>
      {w}
      {"\u00a0"}
    </span>
  ));
}

export function Intro({ stats }: { stats: IntroStats }) {
  const { lead, body } = site.intro;
  // It follows "Hi, I'm Ram," so it starts lower-case.
  const headline = site.intro.headline.charAt(0).toLowerCase() + site.intro.headline.slice(1);
  const headWords = headline.split(" ").length;
  const leadWords = lead.split(" ").length;

  return (
    <div className="mt-32 px-4 sm:mt-40">
      <div className="mx-auto max-w-prose">
        {/* Status: what I'm doing, and what time it is where I am. */}
        <p className="enter flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground" style={{ "--i": 0 } as React.CSSProperties}>
          <span className="inline-flex items-center gap-2 rounded-full py-1 pe-2.5 ps-2 shadow-surface">
            <span aria-hidden className="live-dot" />
            <span className="text-foreground">{site.role}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            {site.location.replace(/\.$/, "")}
            <span aria-hidden>·</span>
            <LiveClock />
          </span>
        </p>

        <h2 className="mt-8 text-balance text-[15px]/7 text-muted-foreground sm:text-lg/8">
          <span className="enter inline-block" style={{ "--i": 1 } as React.CSSProperties}>
            Hi, I&apos;m{"\u00a0"}
          </span>
          {/* Hover or focus the name to see who's behind it. */}
          <span tabIndex={0} className="name-peek enter group relative inline-block cursor-default text-foreground outline-none" style={{ "--i": 2 } as React.CSSProperties}>
            <span className="underline decoration-muted-foreground/40 decoration-dotted underline-offset-4 transition-colors group-hover:decoration-foreground group-focus-visible:decoration-foreground">
              Ram
            </span>
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 z-10 block w-28 origin-bottom -translate-x-1/2 rotate-[-6deg] scale-90 rounded-lg bg-background p-1.5 opacity-0 blur-[4px] shadow-surface transition-[opacity,scale,rotate,filter] duration-200 ease-out group-hover:rotate-[-3deg] group-hover:scale-100 group-hover:opacity-100 group-hover:blur-none group-focus-visible:rotate-[-3deg] group-focus-visible:scale-100 group-focus-visible:opacity-100 group-focus-visible:blur-none"
            >
              <Image src="/about/photo-01.jpg" alt="" width={240} height={320} sizes="112px" className="aspect-[3/4] w-full rounded-[4px] object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10" />
            </span>
            ,{"\u00a0"}
          </span>
          <span className="text-foreground">
            <Words text={headline} from={3} />
          </span>
          <Words text={lead} from={3 + headWords} />
        </h2>

        {!isTodo(body) && <p className="mt-5 text-pretty text-muted-foreground">{body}</p>}

        <div className="enter mt-10 flex flex-wrap items-center gap-3" style={{ "--i": 4 + headWords + leadWords } as React.CSSProperties}>
          <a
            href="#case-studies"
            className="press group inline-flex h-9 items-center gap-2 rounded-full bg-foreground pe-3.5 ps-4 text-background"
          >
            See case studies
            <span aria-hidden className="transition-transform duration-200 ease-out group-hover:translate-y-0.5">↓</span>
          </a>
          <Link
            href="/about-me"
            className="press group inline-flex h-9 items-center gap-2 rounded-full pe-3.5 ps-4 text-muted-foreground shadow-surface transition-[box-shadow,color] hover:text-foreground hover:[box-shadow:var(--shadow-border-hover)]"
          >
            More about me
            <span aria-hidden className="transition-transform duration-200 ease-out group-hover:translate-x-0.5">→</span>
          </Link>
        </div>

        {/* Proof, counted from the content itself. */}
        <dl
          className="enter mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-separator shadow-surface sm:grid-cols-4"
          style={{ "--i": 6 + headWords + leadWords } as React.CSSProperties}
        >
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-1 bg-background px-3.5 py-3.5">
              <dt className="whitespace-nowrap text-muted-foreground">{s.label}</dt>
              <dd className="tnum text-lg/6 text-foreground">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
