import Link from "next/link";
import site from "@/data/site.json";
import { SiteNav } from "./SiteNav";

export function SiteHeader() {
  return (
    <header className="px-4">
      <div className="mx-auto flex max-w-prose flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1>
          <Link href="/">{site.name}</Link>
        </h1>
        <SiteNav />
      </div>
    </header>
  );
}
