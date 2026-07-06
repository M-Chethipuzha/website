import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, Clock } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { formatDate, getAllPosts, getPostBySlug } from "@/lib/posts";

type Params = { slug: string };

/** Pre-render every post at build time (SSG). */
export function generateStaticParams(): Params[] {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

/** Per-post SEO metadata from frontmatter. */
export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <main id="main" className="container-content max-w-3xl py-16 sm:py-20">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-accent-600 dark:text-stone-400 dark:hover:text-accent-400"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        All posts
      </Link>

      <article className="mt-8">
          <Reveal>
            <header>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-stone-500">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={12} aria-hidden="true" />
                  {post.readtime} read
                </span>
              </div>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 sm:text-4xl">
                {post.title}
              </h1>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tags">
                {post.tags.map((tag) => (
                  <li key={tag} className="chip text-xs">
                    {tag}
                  </li>
                ))}
              </ul>
            </header>
          </Reveal>

          <Reveal delay={120}>
            <div className="prose-post mt-10">
              <MDXRemote source={post.content} />
            </div>
          </Reveal>
      </article>
    </main>
  );
}
