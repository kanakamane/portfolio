import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";
import { SectionHeader } from "./SectionHeader";

export function BlogPreviewSection() {
  return (
    <section id="blog" className="border-t border-zinc-800/70 py-20">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeader
          eyebrow="Writing"
          title="Technical Articles"
          description="Notes and architecture guides covering Spring Boot, Spring AI with Gemini, MVC/DAO patterns, and full-stack API integration."
        />

        <Link
          href="/blog"
          className="mb-10 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
        >
          <span>View all posts</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {BLOG_POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-900/70"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span className="font-mono">{post.date}</span>
                <span className="inline-flex items-center gap-1 font-mono">
                  <BookOpen className="h-3.5 w-3.5" />
                  {post.readTime}
                </span>
              </div>

              <h3 className="mt-4 text-base font-semibold leading-snug text-zinc-100 transition-colors group-hover:text-emerald-300">
                {post.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
