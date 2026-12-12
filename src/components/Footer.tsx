import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-zinc-800/80">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 py-10 text-sm text-zinc-500 sm:flex-row sm:items-center">
        <div>
          <p className="font-medium text-zinc-300">{PROFILE.name}</p>
          <p className="mt-0.5 text-xs text-zinc-500">
            {PROFILE.role} · {PROFILE.location}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </Link>
          <Link
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <Linkedin className="h-4 w-4" />
            <span>LinkedIn</span>
          </Link>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <Mail className="h-4 w-4" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
