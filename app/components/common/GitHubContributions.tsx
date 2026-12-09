import { ContributionGraph } from "@/components/home/ContributionGraph";

export default function GitHubContributions({ username }: { username: string }) {
  return <ContributionGraph username={username} />;
}
