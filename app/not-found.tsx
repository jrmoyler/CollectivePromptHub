import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
};

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-5 animate-fade-in">
      <div
        className="text-8xl font-bold text-gradient leading-none select-none"
        aria-hidden="true"
      >
        404
      </div>
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-white">Page not found</h1>
        <p className="text-slate-400 max-w-sm">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
      </div>
      <div className="flex gap-3">
        <Link href="/prompts" className="btn-primary">
          Browse Prompts
        </Link>
        <Link href="/categories" className="btn-secondary">
          View Categories
        </Link>
      </div>
    </div>
  );
}
