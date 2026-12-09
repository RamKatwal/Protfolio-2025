import { GitBranch } from "lucide-react";
import { ExternalLink } from "@/components/site/ExternalLink";
import { ContributionGraph } from "./ContributionGraph";
import { getRecentRepos } from "@/lib/github";
import { formatDate } from "@/lib/format";

export async function LatestWork({ username }: { username: string }) {
  const repos = await getRecentRepos(username);

  return (
    <div>
      <ContributionGraph username={username} />
      {repos?.length ? <hr className="my-10 h-px w-full border-none bg-separator" /> : null}
      {repos?.length ? (
        <ul>
          {repos.map((r) => (
            <li key={r.name} className="not-first:mt-5">
              <header className="flex gap-2">
                <GitBranch aria-hidden className="mt-0.5 size-4 flex-none text-green" />
                <h3>
                  <ExternalLink href={r.html_url}>{r.name}</ExternalLink>
                </h3>
              </header>
              <p className="pl-6 text-pretty text-muted-foreground">
                {[r.description, r.language, `Updated ${formatDate(r.pushed_at)}`].filter(Boolean).join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
