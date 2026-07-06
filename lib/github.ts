/**
 * Server-only GitHub data helpers.
 *
 * Both the route handlers (app/api/github/*) and the server components
 * (GithubProjects, GithubActivity) call these functions directly, so the
 * page never has to make an HTTP round-trip to its own API routes at render
 * time. The routes still exist as a stable JSON surface for client-side use
 * or external consumers.
 *
 * GITHUB_TOKEN is optional: without it you get 60 REST requests/hour and no
 * GraphQL (contributions) access. It is only read here, on the server —
 * never exposed to the client bundle.
 */

import { site } from "@/lib/config";

export type Repo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
};

export type ContributionDay = {
  date: string;
  contributionCount: number;
  /** 0–4 intensity bucket from GitHub */
  level: number;
};

export type ContributionCalendar = {
  totalContributions: number;
  weeks: { days: ContributionDay[] }[];
};

function githubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  // Optional token raises the rate limit. Never hardcode it.
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

/**
 * Public repos, forks/archived excluded, sorted by stars desc then
 * last-updated desc. Cached via ISR for one hour.
 */
export async function fetchRepos(limit = 9): Promise<Repo[]> {
  const res = await fetch(
    `https://api.github.com/users/${site.githubUsername}/repos?sort=updated&per_page=100`,
    {
      headers: githubHeaders(),
      // Next.js data cache: revalidate hourly (ISR for fetch).
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) {
    throw new Error(`GitHub API responded ${res.status}`);
  }

  const repos: Repo[] = await res.json();
  return repos
    .filter((r) => !r.fork && !r.archived)
    .sort(
      (a, b) =>
        b.stargazers_count - a.stargazers_count ||
        Date.parse(b.updated_at) - Date.parse(a.updated_at)
    )
    .slice(0, limit);
}

const CONTRIBUTIONS_QUERY = `
  query ($username: String!) {
    user(login: $username) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

const LEVEL_MAP: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

/**
 * Contribution calendar via the GraphQL API (the REST API does not expose
 * contributions). REQUIRES a token — returns null without one so callers can
 * fall back to the tokenless ghchart.rshah.org SVG embed.
 */
export async function fetchContributions(): Promise<ContributionCalendar | null> {
  if (!process.env.GITHUB_TOKEN) return null;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: CONTRIBUTIONS_QUERY,
      variables: { username: site.githubUsername },
    }),
    next: { revalidate: 3600 },
  });

  if (!res.ok) return null;

  const json = await res.json();
  const calendar =
    json?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar) return null;

  return {
    totalContributions: calendar.totalContributions,
    weeks: calendar.weeks.map(
      (w: { contributionDays: { date: string; contributionCount: number; contributionLevel: string }[] }) => ({
        days: w.contributionDays.map((d) => ({
          date: d.date,
          contributionCount: d.contributionCount,
          level: LEVEL_MAP[d.contributionLevel] ?? 0,
        })),
      })
    ),
  };
}

/** GitHub's language colors for the dot on repo cards (common subset). */
export const LANGUAGE_COLORS: Record<string, string> = {
  Go: "#00ADD8",
  Python: "#3572A5",
  C: "#555555",
  "C++": "#f34b7d",
  "C#": "#178600",
  Java: "#b07219",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  Dockerfile: "#384d54",
  Rust: "#dea584",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Kotlin: "#A97BFF",
  Swift: "#F05138",
};
