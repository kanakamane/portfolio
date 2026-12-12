import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, BookOpen } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";
import { PROFILE } from "@/data/portfolio";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return { title: `Not Found — ${PROFILE.name}` };
  }

  return {
    title: `${post.title} — ${PROFILE.name}`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl py-16 sm:py-20">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>All Articles</span>
      </Link>

      <header className="mt-8 border-b border-zinc-800/80 pb-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-500">
          <span>{post.date}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <BookOpen className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
          {post.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          {post.excerpt}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-emerald-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="mt-10 space-y-10">
        {post.sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="text-xl font-semibold text-zinc-100">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm leading-7 text-zinc-300 sm:text-base"
              >
                {paragraph}
              </p>
            ))}

            {section.code && (
              <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/70">
                {section.code.filename && (
                  <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950/70 px-4 py-2">
                    <span className="font-mono text-xs text-zinc-400">
                      {section.code.filename}
                    </span>
                    <span className="font-mono text-[11px] uppercase text-emerald-400">
                      {section.code.language}
                    </span>
                  </div>
                )}
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-200 sm:text-sm">
                  <code>{section.code.snippet}</code>
                </pre>
              </div>
            )}
          </section>
        ))}
      </div>

      <div className="mt-14 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6">
        <p className="text-sm font-medium text-zinc-200">
          Written by {PROFILE.name}
        </p>
        <p className="mt-1 text-xs text-zinc-400">{PROFILE.role}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/#projects"
            className="text-xs font-medium text-emerald-400 hover:text-emerald-300"
          >
            Explore Projects →
          </Link>
          <Link
            href="/#contact"
            className="text-xs font-medium text-zinc-300 hover:text-zinc-100"
          >
            Get in Touch →
          </Link>
        </div>
      </div>
    </article>
  );
}
