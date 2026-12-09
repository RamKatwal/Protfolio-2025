import type { Metadata } from "next";
import GitHubContributions from "@/app/components/common/GitHubContributions";
import { Section } from "@/components/site/Section";
import site from "@/data/site.json";

export const metadata: Metadata = {
  title: "GitHub",
  description: "GitHub contribution activity",
};

const github = site.socials.find((s) => s.label === "GitHub")!;
const username = github.handle.replace(/^@/, "");

export default function GitHubPage() {
  return (
    <Section title="GitHub" id="github" cta={{ href: github.href, label: "Follow on GitHub", external: true }}>
      <GitHubContributions username={username} />
    </Section>
  );
}
