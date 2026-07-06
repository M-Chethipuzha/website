import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { GithubProjects, GithubProjectsSkeleton } from "@/components/GithubProjects";
import { GithubActivity, GithubActivitySkeleton } from "@/components/GithubActivity";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects — backend systems, security tooling, and observability platforms.",
};

export default function WorkPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Portfolio"
        title="Work"
        subtitle="Systems I've designed, hardened, and shipped — from MFA platforms serving 100K+ users to C-and-Go observability tooling."
      />
      <FeaturedProjects />
      {/* GitHub sections stream in — Suspense keeps first paint fast */}
      <Suspense fallback={<GithubProjectsSkeleton />}>
        <GithubProjects />
      </Suspense>
      <Suspense fallback={<GithubActivitySkeleton />}>
        <GithubActivity />
      </Suspense>
    </main>
  );
}
