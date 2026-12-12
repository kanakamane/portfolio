"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

type FilterOption = "All" | ProjectItem["category"];

const FILTERS: FilterOption[] = ["All", "AI & Extensions", "Full-Stack Web"];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const visibleProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="border-t border-zinc-800/70 py-20">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured Projects"
          description="Full-stack Java applications and Gemini-powered Chrome extensions built with clean MVC/DAO architecture, REST APIs, and React."
        />

        <div className="mb-10 flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                    : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-900/70"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                  <FolderGit2 className="h-3.5 w-3.5" />
                  {project.category}
                </span>
                <Link
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-400 transition-colors group-hover:border-zinc-700 group-hover:text-zinc-100"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <h3 className="mt-4 text-lg font-semibold text-zinc-50">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-zinc-400">
                {project.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {project.summary}
              </p>

              <ul className="mt-4 space-y-2 border-t border-zinc-800/70 pt-4 text-xs leading-relaxed text-zinc-400">
                {project.highlights.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400/80" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5 pt-2">
              {project.tech.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-zinc-800 bg-zinc-950/80 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
