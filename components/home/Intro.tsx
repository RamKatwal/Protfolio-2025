import Link from "next/link";
import { PenTool } from "lucide-react";
import site from "@/data/site.json";
import { isTodo } from "@/lib/todo";

export function Intro() {
  const { headline, lead, body } = site.intro;
  return (
    <div className="mt-40 px-4">
      <div className="mx-auto max-w-prose">
        <h2 className="text-balance text-muted-foreground">
          <span className="text-foreground">
            <PenTool aria-hidden className="mr-1.5 inline size-4 align-[-0.2em]" />
            {headline}
          </span>{" "}
          {lead}
        </h2>
        {!isTodo(body) && <p className="mt-5 text-pretty text-muted-foreground">{body}</p>}
        <Link href="/about-me" className="mt-10 inline-flex gap-1 text-muted-foreground hover:text-foreground">
          More about me →
        </Link>
      </div>
    </div>
  );
}
