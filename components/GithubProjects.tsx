import { GitFork, Github, Star } from "lucide-react";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { fetchRepos, LANGUAGE_COLORS, type Repo } from "@/lib/github";
import { site } from "@/lib/config";

/**
 * Server component: calls the same fetchRepos() helper that backs
 * /api/github, so data is fetched during render (ISR-cached hourly) with no
 * client JS and no HTTP round-trip to our own API. Errors render an inline
 * fallback instead of breaking the page; the Suspense skeleton in
 * app/page.tsx is the loading state.
 */
export async function GithubProjects() {
  let repos: Repo[] = [];
  let failed = false;

  try {
    repos = await fetchRepos(9);
  } catch {
    failed = true;
  }

  return (
    <Section
      id="github"
      eyebrow="04 · Open source"
      title="Live from GitHub"
      subtitle="My most-starred public repositories, refreshed hourly. Forks and archived repos excluded."
    >
      {failed || repos.length === 0 ? (
        <GithubFallback failed={failed} />
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo, i) => (
            <li key={repo.name} className="flex">
              <Reveal delay={i * 70} className="w-full">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="card group flex h-full flex-col transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                <h3 className="flex items-center gap-2 font-mono text-sm font-bold text-stone-900 group-hover:text-accent-600 dark:text-stone-100 dark:group-hover:text-accent-400">
                  <Github size={15} aria-hidden="true" className="shrink-0" />
                  <span className="truncate">{repo.name}</span>
                </h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-stone-600 dark:text-stone-400">
                  {repo.description ?? "No description provided."}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-500 dark:text-stone-500">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full"
                        style={{
                          backgroundColor:
                            LANGUAGE_COLORS[repo.language] ?? "#8b8b8b",
                        }}
                      />
                      {repo.language}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Star size={12} aria-hidden="true" />
                    <span className="sr-only">Stars:</span>
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork size={12} aria-hidden="true" />
                    <span className="sr-only">Forks:</span>
                    {repo.forks_count}
                  </span>
                  <span>
                    Updated{" "}
                    {new Date(repo.updated_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </a>
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

function GithubFallback({ failed }: { failed: boolean }) {
  return (
    <div className="card text-center">
      <p className="text-stone-600 dark:text-stone-400">
        {failed
          ? "Couldn't reach the GitHub API right now."
          : "No public repositories to show yet."}
      </p>
      <a
        href={`https://github.com/${site.githubUsername}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-2 font-medium text-accent-600 hover:text-accent-500 dark:text-accent-400"
      >
        <Github size={16} aria-hidden="true" />
        Browse my profile on GitHub instead
      </a>
    </div>
  );
}

/** Suspense fallback: skeleton cards matching the loaded layout. */
export function GithubProjectsSkeleton() {
  return (
    <Section
      id="github"
      eyebrow="04 · Open source"
      title="Live from GitHub"
      subtitle="My most-starred public repositories, refreshed hourly. Forks and archived repos excluded."
    >
      <div
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        role="status"
        aria-label="Loading repositories"
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="card animate-pulse">
            <div className="h-4 w-2/3 rounded bg-stone-200 dark:bg-stone-800" />
            <div className="mt-3 h-3 w-full rounded bg-stone-200 dark:bg-stone-800" />
            <div className="mt-2 h-3 w-4/5 rounded bg-stone-200 dark:bg-stone-800" />
            <div className="mt-5 h-3 w-1/2 rounded bg-stone-200 dark:bg-stone-800" />
          </div>
        ))}
      </div>
    </Section>
  );
}
