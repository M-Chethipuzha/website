import { NextResponse } from "next/server";
import { fetchRepos } from "@/lib/github";

/**
 * GET /api/github
 *
 * Returns the user's public repos (forks/archived excluded, sorted by stars
 * then recency). The upstream fetch in lib/github.ts uses
 * `next: { revalidate: 3600 }`, so GitHub is hit at most once an hour.
 *
 * GITHUB_TOKEN (optional) is applied server-side in lib/github.ts and never
 * reaches the client — this route only ever returns public repo JSON.
 */
export async function GET() {
  try {
    const repos = await fetchRepos();
    return NextResponse.json(repos, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("[api/github]", error);
    return NextResponse.json(
      { error: "Failed to fetch repositories from GitHub." },
      { status: 502 }
    );
  }
}
