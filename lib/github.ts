export type ContributionDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type Contributions = { days: ContributionDay[]; total: number };
export type Repo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
};

const DAY = 60 * 60 * 24;

export async function getContributions(username: string): Promise<Contributions | null> {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`, {
      next: { revalidate: DAY },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { total: { lastYear: number }; contributions: ContributionDay[] };
    if (!json.contributions?.length) return null;
    return { days: json.contributions, total: json.total.lastYear };
  } catch {
    return null;
  }
}

/** Most recently pushed public, non-fork repos. */
export async function getRecentRepos(username: string, limit = 5): Promise<Repo[] | null> {
  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=20`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: DAY },
    });
    if (!res.ok) return null;
    const repos = (await res.json()) as Repo[];
    return repos.filter((r) => !r.fork && !r.archived).slice(0, limit);
  } catch {
    return null;
  }
}
