import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { formatDate, getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on backend engineering, distributed systems, and performance work.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <main id="main" className="container-content py-16 sm:py-20">
        <Reveal>
          <p className="section-title">Writing</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
            Blog
          </h1>
          <p className="mt-3 max-w-2xl text-stone-600 dark:text-stone-400">
            Notes on backend engineering, distributed systems, and the performance
            work behind my projects.
          </p>
        </Reveal>

        <ul className="mt-12 space-y-6">
          {posts.map((post, i) => (
            <li key={post.slug}>
              <Reveal delay={i * 80}>
              <article className="card group transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <Link href={`/blog/${post.slug}`} className="block">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-stone-500">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={12} aria-hidden="true" />
                      {post.readtime} read
                    </span>
                  </div>
                  <h2 className="mt-2 text-xl font-bold text-stone-900 group-hover:text-accent-600 dark:text-stone-100 dark:group-hover:text-accent-400">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-stone-600 dark:text-stone-400">
                    {post.excerpt}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tags">
                    {post.tags.map((tag) => (
                      <li key={tag} className="chip text-xs">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </Link>
              </article>
              </Reveal>
            </li>
          ))}
      </ul>
    </main>
  );
}
