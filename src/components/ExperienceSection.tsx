import { Award, Briefcase, GraduationCap, Trophy } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
} from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-zinc-800/70 py-20">
      <SectionHeader
        eyebrow="Background"
        title="Experience & Education"
        description="Hands-on full-stack Java internship experience backed by a Computer Science degree and Gen-AI certifications."
      />

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Internship Experience */}
        <div className="lg:col-span-7">
          <div className="mb-4 flex items-center gap-2 text-sm font-medium text-zinc-200">
            <Briefcase className="h-4 w-4 text-emerald-400" />
            <span>Internship Experience</span>
          </div>

          <div className="space-y-6 border-l border-zinc-800 pl-6">
            {EXPERIENCE.map((item) => (
              <div
                key={`${item.organization}-${item.role}`}
                className="relative rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-7 h-2.5 w-2.5 rounded-full border-2 border-zinc-950 bg-emerald-400"
                />

                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-zinc-50">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-emerald-400">
                      {item.organization}
                    </p>
                  </div>
                  <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-xs text-zinc-400">
                    {item.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-300">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Achievements */}
          <div className="mt-8 rounded-2xl border border-zinc-800/80 bg-zinc-900/30 p-6">
            <div className="flex items-center gap-2 text-sm font-medium text-zinc-200">
              <Trophy className="h-4 w-4 text-emerald-400" />
              <span>Achievements & Continuous Learning</span>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-400">
              {ACHIEVEMENTS.map((achievement) => (
                <li key={achievement} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/70" />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Education & Certifications */}
        <div className="space-y-8 lg:col-span-5">
          <div>
            <div className="mb-4 flex items-center gap-2 text-sm font-medium text-zinc-200">
              <GraduationCap className="h-4 w-4 text-emerald-400" />
              <span>Education</span>
            </div>

            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.institution}
                  className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-zinc-100">
                      {edu.institution}
                    </h3>
                    <span className="shrink-0 font-mono text-xs text-zinc-500">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {edu.degree}
                  </p>
                  <p className="mt-3 inline-block rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs text-emerald-300">
                    {edu.score}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center gap-2 text-sm font-medium text-zinc-200">
              <Award className="h-4 w-4 text-emerald-400" />
              <span>Certifications</span>
            </div>

            <div className="space-y-2.5">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-center justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-4 py-3"
                >
                  <span className="text-sm font-medium text-zinc-200">
                    {cert.title}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    {cert.issuer}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
