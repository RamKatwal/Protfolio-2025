import { ContributionGraph } from "@/components/home/ContributionGraph";
import { getContributions } from "@/lib/github";

export default async function GitHubContributions({ username }: { username: string }) {
  const data = await getContributions(username);
  if (!data) {
    return <p className="text-muted-foreground">Couldn&apos;t load contributions right now.</p>;
  }
  return (
    <ContributionGraph
      data={data}
      href={`https://github.com/${username}`}
      caption={`${data.total.toLocaleString("en-US")} contributions in the last year`}
    />
  );
}
