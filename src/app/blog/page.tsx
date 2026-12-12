import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";
import { PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Blog — ${PROFILE.name}`,
  description:
    "Technical articles on Java, Spring Boot, Spring AI, Gemini API Chrome extensions, MVC/DAO architecture, and React integration.",
};

export default function BlogIndexPage() {
  return (
    <div className="py-16 sm:py-20">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 transition-colors hover:text-zinc-100"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Portfolio</span>
      </Link>

      <div className="mt-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
          Engineering Blog
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
          Articles & Architecture Notes
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
          Practical write-ups based on building full-stack Java & Spring Boot
          applications, Gemini-powered Chrome extensions, and React frontends.
        </p>
      </div>

      <div className="mt-12 space-y-6">
        {BLOG_POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group block rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-900/70 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
              <span className="font-mono">{post.date}</span>
              <span className="inline-flex items-center gap-1.5 font-mono">
                <BookOpen className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
            </div>

            <h2 className="mt-3 text-xl font-semibold text-zinc-100 transition-colors group-hover:text-emerald-300">
              {post.title}
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
              {post.excerpt}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
                Read article
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
