import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MWCLogo } from "@/components/brand/MWCLogo";
import { BlogPreview } from "@/components/BlogPreview";
import { site, highlights, services, featuredProjects } from "@/lib/config";

/** Bento card shell — staggered fade-up on load. */
function Card({
  className = "",
  delay = 0,
  children,
}: {
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`animate-fade-up flex flex-col rounded-2xl border border-stone-200 bg-surface-card-light p-6 dark:border-stone-800 dark:bg-surface-card-dark sm:p-8 ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function HomePage() {
  const [stat, ...miniStats] = [highlights[1], highlights[2], highlights[3], highlights[0]];

  return (
    <main id="main">
      <div className="container-content py-5 sm:py-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {/* ── Hero ─────────────────────────────────────────────── */}
          <Card className="min-h-[26rem] justify-between md:col-span-2 lg:col-span-6">
            <div className="flex items-start justify-between gap-4">
              <p className="section-title">Backend &amp; distributed systems</p>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-stone-400">
                ©{new Date().getFullYear()}
              </p>
            </div>
            <h1 className="display-title mt-10 text-[17vw] sm:text-7xl lg:text-[6vw]">
              Software
              <br />
              Engineer
              <span className="text-accent-600 dark:text-accent-400">.</span>
            </h1>
            <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
              <p className="max-w-md text-base leading-relaxed text-stone-600 dark:text-stone-400">
                {site.tagline}
              </p>
              <a
                href={site.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.2em] text-stone-500 transition-colors hover:text-accent-600 dark:hover:text-accent-400"
              >
                Résumé <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </Card>

          {/* ── Portrait / identity ─────────────────────────────── */}
          <Card
            delay={80}
            className="min-h-[18rem] justify-between !border-accent-700 !bg-accent-600 text-white dark:!border-accent-800 dark:!bg-accent-700 lg:col-span-3"
          >
            <p className="section-title !text-white/60 before:!text-white/60">Identity</p>
            <MWCLogo
              title="MWC — the mark of Mathew Chethipuzha"
              className="mx-auto my-8 h-auto w-4/5 text-white"
            />
            <div>
              <p className="font-display text-lg font-bold uppercase tracking-tight">
                {site.name}
              </p>
              <p className="mt-1 text-sm text-white/70">{site.location}</p>
            </div>
          </Card>

          {/* ── Numbers ──────────────────────────────────────────── */}
          <Card delay={140} className="justify-between lg:col-span-3">
            <p className="section-title">Numbers</p>
            <div className="my-6">
              <p className="display-title text-6xl">{stat.value}</p>
              <p className="mt-2 text-base text-stone-600 dark:text-stone-400">{stat.label}</p>
            </div>
            <dl>
              {miniStats.map((h) => (
                <div
                  key={h.label}
                  className="flex items-baseline justify-between gap-4 border-t border-stone-200 py-2.5 dark:border-stone-800"
                >
                  <dd className="font-display text-xl font-bold">{h.value}</dd>
                  <dt className="text-right font-mono text-[11px] uppercase tracking-[0.12em] text-stone-500">
                    {h.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Card>

          {/* ── Services ─────────────────────────────────────────── */}
          <Card delay={200} className="lg:col-span-5">
            <p className="section-title">Services</p>
            <h2 className="display-title mt-4 text-4xl">
              What I do<span className="text-accent-600 dark:text-accent-400">.</span>
            </h2>
            <ul className="mt-8">
              {services.map((service, i) => (
                <li key={service.title}>
                  <Link
                    href="/about"
                    className="group flex items-start gap-4 border-t border-stone-200 py-4 dark:border-stone-800"
                  >
                    <span className="pt-0.5 font-mono text-xs text-stone-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">
                      <span className="block font-semibold text-stone-900 group-hover:text-accent-600 dark:text-stone-100 dark:group-hover:text-accent-400">
                        {service.title}
                      </span>
                      <span className="mt-0.5 block text-base text-stone-500 dark:text-stone-400">
                        {service.description.split("—")[0].split(".")[0]}.
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="mt-1 text-stone-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-600 dark:group-hover:text-accent-400"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Card>

          {/* ── Featured projects ────────────────────────────────── */}
          <Card delay={260} className="justify-between lg:col-span-4">
            <div>
              <p className="section-title">Featured · Selected work</p>
              <h2 className="display-title mt-4 text-4xl">
                Projects<span className="text-accent-600 dark:text-accent-400">.</span>
              </h2>
              <ul className="mt-8">
                {featuredProjects.map((project, i) => (
                  <li key={project.title}>
                    <Link
                      href="/work"
                      className="group flex items-baseline gap-4 border-t border-stone-200 py-4 dark:border-stone-800"
                    >
                      <span className="font-mono text-xs text-stone-400">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 font-semibold text-stone-900 group-hover:text-accent-600 dark:text-stone-100 dark:group-hover:text-accent-400">
                        {project.title.split("—")[0].trim()}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-stone-500">
                        {project.tech[0]}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/work"
              className="group mt-6 inline-flex items-center gap-1 border-t border-stone-200 pt-4 font-mono text-xs uppercase tracking-[0.2em] text-stone-500 transition-colors hover:text-accent-600 dark:border-stone-800 dark:hover:text-accent-400"
            >
              View archive
              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </Card>

          {/* ── Let's talk ───────────────────────────────────────── */}
          <Card
            delay={320}
            className="justify-between !border-stone-800 !bg-stone-950 text-white dark:!border-stone-800 dark:!bg-stone-950 lg:col-span-3"
          >
            <p className="section-title !text-white/50 before:!text-accent-400">Let&apos;s talk</p>
            <h2 className="display-title my-8 text-4xl !text-white">
              Have a project
              <span className="text-accent-400">?</span>
            </h2>
            <div>
              <p className="text-base text-white/60">
                Open for select projects &amp; full-time roles.
              </p>
              <Link
                href="/contact"
                className="group mt-5 flex items-center justify-between rounded-xl bg-white px-4 py-3 font-mono text-xs uppercase tracking-[0.2em] text-stone-950 transition-colors hover:bg-accent-100"
              >
                Start a project
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
              <div className="mt-6 flex items-center justify-between">
                <div className="flex gap-4">
                  {site.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/50 transition-colors hover:text-white"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-accent-400">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-400" />
                  Open
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <BlogPreview />
    </main>
  );
}
