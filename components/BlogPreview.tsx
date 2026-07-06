import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { formatDate, getAllPosts } from "@/lib/posts";

export function BlogPreview() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <Section
      id="blog"
      eyebrow="07 · Writing"
      title="Recent posts"
      subtitle="Notes on backend engineering, performance work, and the systems I build."
    >
      {posts.length === 0 ? (
        <p className="text-stone-600 dark:text-stone-400">
          No posts yet — check back soon.
        </p>
      ) : (
        <div className="grid gap-5 md:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 80}>
              <article className="card group h-full">
                <Link href={`/blog/${post.slug}`} className="flex h-full flex-col">
                  <time
                    dateTime={post.date}
                    className="font-mono text-xs text-stone-500 dark:text-stone-500"
                  >
                    {formatDate(post.date)}
                  </time>
                  <h3 className="mt-2 font-bold text-stone-900 group-hover:text-accent-600 dark:text-stone-100 dark:group-hover:text-accent-400">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs text-stone-500">
                    <Clock size={12} aria-hidden="true" />
                    {post.readtime} read
                  </span>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      )}

      <div className="mt-10 text-center">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-medium text-accent-600 hover:text-accent-500 dark:text-accent-400"
        >
          All posts
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </Section>
  );
}
