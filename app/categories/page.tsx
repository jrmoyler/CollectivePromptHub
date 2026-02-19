import type { Metadata } from "next";
import Link from "next/link";
import { getCategoryStats } from "@/lib/data";
import { clsx } from "clsx";

export const metadata: Metadata = {
  title: "Categories",
  description:
    "Browse AI prompts organized by category — from Coding and Writing to Data Science and Healthcare.",
};

export default function CategoriesPage() {
  const categories = getCategoryStats();
  const total = categories.reduce((sum, c) => sum + c.count, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-white">
          Browse <span className="text-gradient">Categories</span>
        </h1>
        <p className="text-sm text-slate-400">
          {total.toLocaleString()} prompts across {categories.length} categories.
        </p>
      </div>

      {/* Category Grid */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        role="list"
        aria-label="Prompt categories"
      >
        {categories.map((cat) => (
          <Link
            key={cat.name}
            href={`/prompts?category=${encodeURIComponent(cat.name)}`}
            role="listitem"
            className={clsx(
              "card card-hover group flex items-center gap-4 p-5",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50"
            )}
            aria-label={`${cat.name}: ${cat.count} prompts`}
          >
            {/* Icon */}
            <div
              className={clsx(
                "w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0",
                "border",
                cat.color
              )}
              aria-hidden="true"
            >
              {cat.icon}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h2 className="font-semibold text-white text-sm group-hover:text-brand-400 transition-colors duration-150">
                {cat.name}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {cat.count.toLocaleString()} prompt{cat.count !== 1 ? "s" : ""}
              </p>
            </div>

            {/* Arrow */}
            <svg
              className="w-4 h-4 text-slate-600 group-hover:text-brand-500 transition-colors duration-150 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </Link>
        ))}
      </div>

      {/* Browse all link */}
      <div className="pt-2 text-center">
        <Link href="/prompts" className="btn-secondary">
          Browse All Prompts
        </Link>
      </div>
    </div>
  );
}
