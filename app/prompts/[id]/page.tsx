import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getPromptById } from "@/lib/data";
import { CopyButton } from "./CopyButton";

interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const prompt = getPromptById(params.id);
  if (!prompt) return { title: "Prompt not found" };

  return {
    title: prompt.title,
    description: prompt.description,
  };
}

const DIFFICULTY_COLORS = {
  Beginner: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
  Intermediate: "bg-blue-500/10 text-blue-400 border border-blue-500/20",
  Advanced: "bg-orange-500/10 text-orange-400 border border-orange-500/20",
  Expert: "bg-red-500/10 text-red-400 border border-red-500/20",
} as const;

export default function PromptDetailPage({ params }: Props) {
  const prompt = getPromptById(params.id);

  if (!prompt) {
    notFound();
  }

  const createdDate = new Date(prompt.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-sm text-slate-500">
          <li>
            <Link
              href="/prompts"
              className="hover:text-white transition-colors duration-150"
            >
              Prompts
            </Link>
          </li>
          <li aria-hidden="true" className="text-slate-700">/</li>
          <li className="text-slate-400 truncate">{prompt.category}</li>
        </ol>
      </nav>

      {/* Title & meta */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-start gap-2">
          <span
            className={`badge border ${DIFFICULTY_COLORS[prompt.difficulty]}`}
          >
            {prompt.difficulty}
          </span>
          <span className="tag">{prompt.category}</span>
          <span className="tag">{prompt.model}</span>
          {prompt.isFeatured && (
            <span className="badge bg-amber-500/10 text-amber-400 border border-amber-500/20">
              ⭐ Featured
            </span>
          )}
        </div>

        <h1 className="text-2xl font-bold text-white leading-snug">
          {prompt.title}
        </h1>
        <p className="text-sm text-slate-400 leading-relaxed">
          {prompt.description}
        </p>
      </div>

      {/* Stats row */}
      <div className="flex flex-wrap gap-5 text-sm py-4 border-y border-surface-border">
        <div className="flex items-center gap-2 text-slate-400">
          <span aria-hidden="true">👤</span>
          <span>by <strong className="text-slate-300">{prompt.author}</strong></span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <span aria-hidden="true">📅</span>
          <time dateTime={prompt.createdAt}>{createdDate}</time>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <span aria-hidden="true">⚡</span>
          <span>{prompt.useCount.toLocaleString()} uses</span>
        </div>
        <div
          className="flex items-center gap-1"
          aria-label={`Rated ${prompt.rating} out of 5`}
        >
          {Array.from({ length: 5 }, (_, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={
                i < Math.round(prompt.rating)
                  ? "text-amber-400"
                  : "text-slate-700"
              }
            >
              ★
            </span>
          ))}
          <span className="text-slate-400 text-sm ml-1">
            {prompt.rating} ({prompt.ratingCount} ratings)
          </span>
        </div>
      </div>

      {/* Prompt content */}
      <section aria-label="Prompt content">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-slate-300">
            Prompt Template
          </h2>
          <CopyButton text={prompt.content} />
        </div>
        <div className="card p-5 relative">
          <pre className="text-sm text-slate-300 font-mono leading-relaxed whitespace-pre-wrap break-words">
            {prompt.content}
          </pre>
        </div>
        <p className="text-xs text-slate-600 mt-2">
          Replace <code className="text-brand-400">&#123;&#123;placeholders&#125;&#125;</code> with your specific values before use.
        </p>
      </section>

      {/* Tags */}
      {prompt.tags.length > 0 && (
        <section aria-label="Tags">
          <h2 className="text-sm font-semibold text-slate-300 mb-2">Tags</h2>
          <div className="flex flex-wrap gap-2">
            {prompt.tags.map((tag) => (
              <Link
                key={tag}
                href={`/prompts?search=${encodeURIComponent(tag)}`}
                className="tag hover:border-brand-600/40 hover:text-brand-400 transition-colors duration-150"
              >
                #{tag}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Back link */}
      <div className="pt-4">
        <Link
          href="/prompts"
          className="btn-secondary inline-flex"
          aria-label="Back to all prompts"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Prompts
        </Link>
      </div>
    </div>
  );
}
