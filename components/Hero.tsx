import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { site } from "@/lib/config";
import { Reveal } from "@/components/Reveal";
import { MWCLogo } from "@/components/brand/MWCLogo";

export function Hero() {
  return (
    <section aria-label="Introduction" className="relative overflow-hidden">
      {/* Subtle radial ink glow behind the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(28,27,23,0.06),transparent)] dark:bg-[radial-gradient(60%_50%_at_50%_0%,rgba(236,234,229,0.05),transparent)]"
      />
      {/* Oversized MWC watermark bleeding off the edge */}
      <MWCLogo
        decorative
        className="pointer-events-none absolute -bottom-10 -right-16 hidden h-44 w-auto text-accent-600 opacity-[0.05] dark:text-accent-400 dark:opacity-[0.07] lg:block"
      />
      <div className="container-content relative py-24 sm:py-32">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-300/50 bg-accent-50 px-3.5 py-1.5 text-sm font-medium text-accent-800 dark:border-accent-700/50 dark:bg-accent-900/30 dark:text-accent-300">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
            </span>
            {site.availability}
          </span>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="mt-6 max-w-5xl text-5xl font-bold tracking-tight text-stone-900 dark:text-stone-50 sm:text-7xl lg:text-8xl">
            {site.name}
          </h1>
          <p className="mt-4 font-mono text-xl text-accent-600 dark:text-accent-400">
            {site.role}
          </p>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-stone-600 dark:text-stone-400">
            {site.tagline} {site.pitch}
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-accent-600 px-5 py-3 font-medium text-white shadow-lg shadow-accent-600/20 transition-colors hover:bg-accent-500"
            >
              Let&apos;s work together
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a
              href={site.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-stone-300 px-5 py-3 font-medium text-stone-700 transition-colors hover:border-stone-400 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-300 dark:hover:border-stone-600 dark:hover:bg-stone-800/50"
            >
              <FileText size={18} aria-hidden="true" />
              View résumé
            </a>
          </div>
          <p className="mt-6 font-mono text-sm text-stone-500 dark:text-stone-500">
            {site.location}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
