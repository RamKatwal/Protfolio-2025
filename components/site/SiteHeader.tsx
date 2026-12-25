import Link from "next/link";
import site from "@/data/site.json";
import { SiteNav } from "./SiteNav";

export function SiteHeader() {
  return (
    <header className="px-4">
      <div className="mx-auto flex max-w-prose flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1>
            <Link href="/">{site.name}</Link>
          </h1>
          <p className="text-muted-foreground">{site.role}</p>
          <p className="text-muted-foreground">{site.location}</p>
        </div>
        <SiteNav />
      </div>
    </header>
  );
}
