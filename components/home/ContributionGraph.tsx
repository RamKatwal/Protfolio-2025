"use client";

import { GitHubCalendar } from "react-github-calendar";
import { useTheme } from "next-themes";

// Same scale as the site's green accent (Tailwind green-600 light / green-500 dark).
const theme = {
  light: ["#f4f4f5", "#bbf7d0", "#4ade80", "#16a34a", "#166534"],
  dark: ["#191a1d", "#14532d", "#15803d", "#22c55e", "#86efac"],
};

// The last ~6 months: a full year in a 65ch column makes the squares too small to read.
const WEEKS = 26;
const lastMonths = <T,>(days: T[]) => days.slice(-(WEEKS * 7 + 1));

export function ContributionGraph({ username }: { username: string }) {
  const { resolvedTheme } = useTheme();

  return (
    <a
      href={`https://github.com/${username}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub contributions (opens in new tab)"
      // Full-size blocks; globals.css scales them to the column on desktop and scrolls them on phones.
      className="gh-calendar block text-muted-foreground"
    >
      <GitHubCalendar
        username={username}
        colorScheme={resolvedTheme === "dark" ? "dark" : "light"}
        theme={theme}
        blockSize={13}
        blockMargin={4}
        blockRadius={2}
        fontSize={12}
        transformData={lastMonths}
        labels={{ totalCount: "{{count}} contributions in the last 6 months" }}
        errorMessage="Couldn't load contributions right now."
      />
    </a>
  );
}
