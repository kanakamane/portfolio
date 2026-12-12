"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const CORE_METRICS = [
  { label: "Primary Stack", value: "Java 8+ · Spring Boot · React.js" },
  { label: "Data Layer", value: "MySQL · JDBC · Hibernate · MongoDB" },
  { label: "AI Tooling", value: "Spring AI · Gemini API · Extensions" },
  { label: "Degree", value: "B.E. CSE (2022–2026) · CGPA 7.36" },
];

export function HeroSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1 text-xs text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
            {PROFILE.name}
          </h1>
          <p className="mt-2 font-mono text-sm text-emerald-400 sm:text-base">
            {PROFILE.role}
          </p>

          <p className="mt-6 text-base leading-relaxed text-zinc-300 sm:text-lg">
            {PROFILE.headline}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            {PROFILE.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-emerald-400"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800/80"
            >
              <Mail className="h-4 w-4 text-zinc-400" />
              <span>Contact Me</span>
            </Link>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800/80 bg-zinc-950 px-3.5 py-2.5 text-xs font-mono text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-200"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied email</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-zinc-500" />
              {PROFILE.location}
            </span>
            <Link
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
            >
              <Github className="h-3.5 w-3.5" />
              <span>github.com/kanakamane</span>
            </Link>
            <Link
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-6 shadow-2xl shadow-black/40">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              </div>
              <span className="font-mono text-xs text-zinc-500">
                developer.profile.json
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {CORE_METRICS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-zinc-800/70 bg-zinc-950/70 px-4 py-3"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-zinc-200">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
