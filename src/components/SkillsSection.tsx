import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function SkillsSection() {
  return (
    <section id="skills" className="border-t border-zinc-800/70 py-20">
      <SectionHeader
        eyebrow="Capabilities"
        title="Technical Skills"
        description="Core languages, Java backend frameworks, React frontend tooling, databases, and AI integration technologies I work with."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-colors hover:border-zinc-700"
          >
            <h3 className="font-mono text-xs uppercase tracking-wider text-emerald-400">
              {group.category}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-zinc-800 bg-zinc-950/90 px-2.5 py-1 text-xs text-zinc-200 transition-colors hover:border-zinc-700 hover:text-zinc-50"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
