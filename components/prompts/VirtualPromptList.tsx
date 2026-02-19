"use client";

import { useEffect, useRef, useCallback } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useFilterStore } from "@/lib/store/filters";
import { PromptCard } from "./PromptCard";
import { SkeletonCard } from "@/components/ui/SkeletonCard";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import type { PromptsPage } from "@/lib/types";

const ITEM_HEIGHT = 220; // px — estimated card height, virtualizer will correct it
const OVERSCAN = 5;
const PAGE_SIZE = 20;

async function fetchPromptsPage({
  pageParam,
  search,
  category,
  sort,
  model,
  difficulty,
}: {
  pageParam: string | undefined;
  search: string;
  category: string;
  sort: string;
  model: string;
  difficulty: string;
}): Promise<PromptsPage> {
  const params = new URLSearchParams({
    limit: String(PAGE_SIZE),
    ...(pageParam ? { cursor: pageParam } : {}),
    ...(search ? { search } : {}),
    ...(category !== "All" ? { category } : {}),
    ...(sort ? { sort } : {}),
    ...(model !== "All" ? { model } : {}),
    ...(difficulty !== "All" ? { difficulty } : {}),
  });

  const res = await fetch(`/api/prompts?${params.toString()}`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch prompts: ${res.statusText}`);
  }

  return res.json() as Promise<PromptsPage>;
}

function EmptyState({ hasFilters }: { hasFilters: boolean }) {
  const resetFilters = useFilterStore((s) => s.resetFilters);

  return (
    <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
      <div className="text-5xl" aria-hidden="true">
        {hasFilters ? "🔍" : "✨"}
      </div>
      <h3 className="text-lg font-semibold text-white">
        {hasFilters ? "No prompts match your filters" : "No prompts yet"}
      </h3>
      <p className="text-sm text-slate-400 max-w-xs">
        {hasFilters
          ? "Try adjusting or clearing your search and filters."
          : "Check back soon — more prompts are on the way."}
      </p>
      {hasFilters && (
        <button onClick={resetFilters} className="btn-primary mt-2">
          Clear all filters
        </button>
      )}
    </div>
  );
}

export function VirtualPromptList() {
  const { search, category, sort, model, difficulty, hasActiveFilters } =
    useFilterStore();

  const queryKey = ["prompts", { search, category, sort, model, difficulty }] as const;

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
    refetch,
  } = useInfiniteQuery({
    queryKey,
    queryFn: ({ pageParam }) =>
      fetchPromptsPage({
        pageParam: pageParam as string | undefined,
        search,
        category,
        sort,
        model,
        difficulty,
      }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    staleTime: 2 * 60 * 1000,
  });

  // Flatten all fetched pages into one array
  const allPrompts = data?.pages.flatMap((page) => page.data) ?? [];
  const total = data?.pages[0]?.total ?? 0;

  // ── Virtualizer Setup ─────────────────────────────────────────────────
  const parentRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: hasNextPage ? allPrompts.length + 1 : allPrompts.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ITEM_HEIGHT,
    overscan: OVERSCAN,
    measureElement:
      typeof window !== "undefined" &&
      navigator.userAgent.indexOf("Firefox") === -1
        ? (element) => element?.getBoundingClientRect().height
        : undefined,
  });

  const virtualItems = virtualizer.getVirtualItems();

  // ── Infinite Scroll Trigger ───────────────────────────────────────────
  const fetchMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      void fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  useEffect(() => {
    const lastItem = virtualItems[virtualItems.length - 1];
    if (!lastItem) return;

    // Trigger fetch when the user scrolls to within 3 items of the bottom
    if (
      lastItem.index >= allPrompts.length - 3 &&
      hasNextPage &&
      !isFetchingNextPage
    ) {
      fetchMore();
    }
  }, [virtualItems, allPrompts.length, hasNextPage, isFetchingNextPage, fetchMore]);

  // ── Render States ─────────────────────────────────────────────────────

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 12 }, (_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
        <div className="text-5xl" aria-hidden="true">⚠️</div>
        <h3 className="text-lg font-semibold text-white">Failed to load prompts</h3>
        <p className="text-sm text-slate-400 max-w-xs">
          {error instanceof Error ? error.message : "Something went wrong."}
        </p>
        <button onClick={() => void refetch()} className="btn-primary mt-2">
          Retry
        </button>
      </div>
    );
  }

  if (allPrompts.length === 0) {
    return <EmptyState hasFilters={hasActiveFilters()} />;
  }

  return (
    <ErrorBoundary>
      {/* Total count */}
      <p className="text-xs text-slate-500 mb-3" aria-live="polite">
        Showing {allPrompts.length.toLocaleString()} of {total.toLocaleString()} prompts
      </p>

      {/*
        We use a flat virtualizer over individual prompt cards rather than rows.
        The cards are laid out in a responsive grid via CSS. The virtualizer only
        renders cards that are currently visible in the scroll viewport.

        Implementation: scrollable wrapper → absolute positioned virtual container →
        translated visible items inside a CSS grid sub-container.
      */}
      <div
        ref={parentRef}
        className="h-[calc(100vh-280px)] min-h-96 overflow-y-auto virtual-container rounded-lg"
        aria-label={`Prompt list, ${allPrompts.length} of ${total} prompts loaded`}
      >
        <div
          style={{ height: `${virtualizer.getTotalSize()}px` }}
          className="relative w-full"
        >
          {virtualItems.map((virtualRow) => {
            const isLoaderRow = virtualRow.index > allPrompts.length - 1;
            const prompt = isLoaderRow ? null : allPrompts[virtualRow.index];

            return (
              <div
                key={virtualRow.key}
                data-index={virtualRow.index}
                ref={virtualizer.measureElement}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  transform: `translateY(${virtualRow.start}px)`,
                }}
                className="pb-4 px-0.5"
              >
                {isLoaderRow ? (
                  <div className="flex items-center justify-center py-8">
                    {isFetchingNextPage ? (
                      <LoadingSpinner label="Loading more prompts" />
                    ) : (
                      <button
                        onClick={fetchMore}
                        className="btn-secondary text-xs"
                      >
                        Load more
                      </button>
                    )}
                  </div>
                ) : prompt ? (
                  <PromptCard prompt={prompt} />
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </ErrorBoundary>
  );
}

// ─── Grid layout version (non-virtual, for smaller result sets) ────────────

export function PromptGrid({ prompts }: { prompts: import("@/lib/types").Prompt[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {prompts.map((prompt) => (
        <PromptCard key={prompt.id} prompt={prompt} />
      ))}
    </div>
  );
}
