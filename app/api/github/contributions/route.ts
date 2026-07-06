import { NextResponse } from "next/server";
import { fetchContributions } from "@/lib/github";
import { site } from "@/lib/config";

/**
 * GET /api/github/contributions
 *
 * PATH A (token configured): queries the GitHub **GraphQL** API for
 * contributionsCollection.contributionCalendar — the REST API does not
 * expose contribution data. Returns `{ source: "graphql", calendar }`.
 *
 * PATH B (no token): GraphQL requires auth, so we return
 * `{ source: "fallback", fallbackUrl }` pointing at the tokenless SVG chart
 * from ghchart.rshah.org, which the GithubActivity component embeds as an
 * <img> instead of rendering the native heatmap.
 */
export async function GET() {
  try {
    const calendar = await fetchContributions();

    if (calendar) {
      return NextResponse.json(
        { source: "graphql", calendar },
        {
          headers: {
            "Cache-Control":
              "public, s-maxage=3600, stale-while-revalidate=86400",
          },
        }
      );
    }

    return NextResponse.json({
      source: "fallback",
      fallbackUrl: `https://ghchart.rshah.org/${site.githubUsername}`,
    });
  } catch (error) {
    console.error("[api/github/contributions]", error);
    return NextResponse.json(
      { error: "Failed to fetch contribution data." },
      { status: 502 }
    );
  }
}
