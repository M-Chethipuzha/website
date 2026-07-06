/* eslint-disable @next/next/no-img-element */
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { fetchContributions, type ContributionCalendar } from "@/lib/github";
import { site } from "@/lib/config";

/**
 * Server component with two clearly-separated rendering paths:
 *
 * PATH A — GITHUB_TOKEN set: lib/github.ts queries the GraphQL API
 *   (contributionsCollection.contributionCalendar — contributions are NOT
 *   available via REST) and we render a native, theme-matched heatmap.
 *
 * PATH B — no token: GraphQL needs auth, so we embed the tokenless SVG from
 *   ghchart.rshah.org as a plain <img>. Less pretty, zero configuration.
 */
export async function GithubActivity() {
  let calendar: ContributionCalendar | null = null;
  try {
    calendar = await fetchContributions();
  } catch {
    calendar = null; // fall through to the tokenless embed
  }

  return (
    <Section
      id="activity"
      eyebrow="05 · Activity"
      title="Contribution graph"
      subtitle={
        calendar
          ? `${calendar.totalContributions.toLocaleString()} contributions in the last year.`
          : undefined
      }
    >
      <Reveal>
        <div className="card overflow-x-auto">
          {calendar ? (
            <Heatmap calendar={calendar} />
          ) : (
            /* PATH B: tokenless fallback. The chart colors are fixed by the
               external service, so we soften it slightly in dark mode. */
            <img
              src={`https://ghchart.rshah.org/1c1b17/${site.githubUsername}`}
              alt={`GitHub contribution chart for ${site.githubUsername}`}
              className="w-full min-w-[640px] dark:opacity-80"
              loading="lazy"
            />
          )}
        </div>
      </Reveal>
      <p className="mt-4 text-sm text-stone-500 dark:text-stone-500">
        Live from{" "}
        <a
          href={`https://github.com/${site.githubUsername}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-accent-600 underline underline-offset-2 hover:text-accent-500 dark:text-accent-400"
        >
          github.com/{site.githubUsername}
        </a>
        {calendar ? ", refreshed hourly." : "."}
      </p>
    </Section>
  );
}

/** Theme-matched heatmap rendered from GraphQL calendar data. */
function Heatmap({ calendar }: { calendar: ContributionCalendar }) {
  // Accent-scale buckets for levels 0–4, tuned for both themes via classes.
  const LEVEL_CLASSES = [
    "bg-stone-200 dark:bg-stone-800",
    "bg-accent-200 dark:bg-accent-900",
    "bg-accent-300 dark:bg-accent-700",
    "bg-accent-500 dark:bg-accent-500",
    "bg-accent-700 dark:bg-accent-300",
  ];

  return (
    <div>
      <div
        className="flex min-w-[720px] gap-[3px]"
        role="img"
        aria-label={`Contribution heatmap: ${calendar.totalContributions} contributions in the last year`}
      >
        {calendar.weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.days.map((day) => (
              <div
                key={day.date}
                title={`${day.contributionCount} contribution${
                  day.contributionCount === 1 ? "" : "s"
                } on ${day.date}`}
                className={`heatmap-cell h-[11px] w-[11px] rounded-[2px] ${LEVEL_CLASSES[day.level]}`}
                /* Sweep left-to-right, one column at a time. */
                style={{ "--cell-delay": `${wi * 18}ms` } as React.CSSProperties}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 flex min-w-[720px] items-center justify-end gap-1.5 text-xs text-stone-500">
        Less
        {LEVEL_CLASSES.map((cls) => (
          <span key={cls} aria-hidden="true" className={`h-[11px] w-[11px] rounded-[2px] ${cls}`} />
        ))}
        More
      </div>
    </div>
  );
}

/** Suspense fallback while contribution data streams in. */
export function GithubActivitySkeleton() {
  return (
    <Section id="activity" eyebrow="05 · Activity" title="Contribution graph">
      <div
        className="card h-44 animate-pulse"
        role="status"
        aria-label="Loading contribution graph"
      />
    </Section>
  );
}
