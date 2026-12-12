import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
        404
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-zinc-100">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-zinc-400">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-200 transition-colors hover:border-zinc-700 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Portfolio</span>
      </Link>
    </div>
  );
}
