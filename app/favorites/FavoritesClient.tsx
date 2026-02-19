"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { useFavoritesStore } from "@/lib/store/favorites";
import { PromptCard } from "@/components/prompts/PromptCard";
import { SkeletonGrid } from "@/components/ui/SkeletonCard";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import type { Prompt } from "@/lib/types";

async function fetchFavoritePrompts(ids: string[]): Promise<Prompt[]> {
  if (ids.length === 0) return [];

  // Fetch all favorites in parallel
  const batches: Promise<Prompt | null>[] = [];

  for (const id of ids) {
    batches.push(
      fetch(`/api/prompts/${id}`)
        .then((r) => (r.ok ? (r.json() as Promise<Prompt>) : null))
        .catch(() => null)
    );
  }

  const results = await Promise.all(batches);
  return results.filter((p): p is Prompt => p !== null);
}

function EmptyFavorites() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
      <div className="text-6xl" aria-hidden="true">☆</div>
      <h2 className="text-lg font-semibold text-white">No favorites yet</h2>
      <p className="text-sm text-slate-400 max-w-xs">
        Star any prompt from the library to save it here for quick access.
      </p>
      <Link href="/prompts" className="btn-primary mt-2">
        Browse Prompts
      </Link>
    </div>
  );
}

export function FavoritesClient() {
  const { ids, hydrated } = useFavoritesStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const favoriteIds = Array.from(ids);

  const { data: prompts, isLoading, isError } = useQuery({
    queryKey: ["favorites", favoriteIds],
    queryFn: () => fetchFavoritePrompts(favoriteIds),
    enabled: mounted && hydrated && favoriteIds.length > 0,
    staleTime: 5 * 60 * 1000,
  });

  // SSR / hydration guard
  if (!mounted || !hydrated) {
    return <SkeletonGrid count={3} />;
  }

  if (favoriteIds.length === 0) {
    return <EmptyFavorites />;
  }

  if (isLoading) {
    return <SkeletonGrid count={Math.min(favoriteIds.length, 6)} />;
  }

  if (isError || !prompts) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
        <span className="text-4xl" aria-hidden="true">⚠️</span>
        <p className="text-sm text-slate-400">Failed to load your favorites.</p>
        <Link href="/prompts" className="btn-secondary text-sm">
          Browse Prompts
        </Link>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <p className="text-xs text-slate-500 mb-4" aria-live="polite">
        {prompts.length} saved prompt{prompts.length !== 1 ? "s" : ""}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {prompts.map((prompt) => (
          <PromptCard key={prompt.id} prompt={prompt} />
        ))}
      </div>
    </ErrorBoundary>
  );
}
