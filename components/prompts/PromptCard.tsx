"use client";

import Link from "next/link";
import { clsx } from "clsx";
import { useFavoritesStore } from "@/lib/store/favorites";
import type { Prompt, Difficulty } from "@/lib/types";

interface PromptCardProps {
  prompt: Prompt;
  className?: string;
}

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  Beginner: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Intermediate: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Advanced: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  Expert: "bg-red-500/10 text-red-400 border-red-500/20",
};

function StarRating({ rating, count }: { rating: number; count: number }) {
  const filled = Math.round(rating);
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`Rating: ${rating} out of 5 from ${count} reviews`}
    >
      <div className="flex" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <span
            key={i}
            className={clsx(
              "text-xs",
              i < filled ? "text-amber-400" : "text-slate-600"
            )}
          >
            ★
          </span>
        ))}
      </div>
      <span className="text-xs text-slate-500">({count})</span>
    </div>
  );
}

export function PromptCard({ prompt, className }: PromptCardProps) {
  const { toggleFavorite, isFavorite, hydrated } = useFavoritesStore();
  const favorited = hydrated && isFavorite(prompt.id);

  return (
    <article
      className={clsx(
        "card card-hover flex flex-col gap-3 p-5 animate-fade-in",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <Link
          href={`/prompts/${prompt.id}`}
          className="group flex-1 min-w-0"
          aria-label={`View prompt: ${prompt.title}`}
        >
          <h3 className="font-semibold text-white text-sm leading-snug line-clamp-2 group-hover:text-brand-400 transition-colors duration-150">
            {prompt.title}
          </h3>
        </Link>

        {/* Favorite Button */}
        <button
          onClick={() => toggleFavorite(prompt.id)}
          aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={favorited}
          className={clsx(
            "shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-150",
            "focus:outline-none focus:ring-2 focus:ring-brand-500/50",
            favorited
              ? "bg-amber-500/10 text-amber-400 hover:bg-amber-500/20"
              : "text-slate-500 hover:text-amber-400 hover:bg-surface-hover"
          )}
        >
          <span aria-hidden="true" className="text-base leading-none">
            {favorited ? "★" : "☆"}
          </span>
        </button>
      </div>

      {/* Description */}
      <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 flex-1">
        {prompt.description}
      </p>

      {/* Tags */}
      <div
        className="flex flex-wrap gap-1.5"
        aria-label="Prompt tags"
      >
        {prompt.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-surface-border/60 gap-2 flex-wrap">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={clsx(
              "badge border text-xs",
              DIFFICULTY_STYLES[prompt.difficulty]
            )}
          >
            {prompt.difficulty}
          </span>
          <span className="text-xs text-slate-500 truncate" aria-label={`Model: ${prompt.model}`}>
            {prompt.model}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <StarRating rating={prompt.rating} count={prompt.ratingCount} />
          <span
            className="text-xs text-slate-500"
            aria-label={`Used ${prompt.useCount.toLocaleString()} times`}
          >
            {prompt.useCount > 1000
              ? `${(prompt.useCount / 1000).toFixed(1)}k uses`
              : `${prompt.useCount} uses`}
          </span>
        </div>
      </div>
    </article>
  );
}
