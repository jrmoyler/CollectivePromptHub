import type { Metadata } from "next";
import { Suspense } from "react";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { SkeletonGrid } from "@/components/ui/SkeletonCard";
import { PromptPageClient } from "./PromptPageClient";

export const metadata: Metadata = {
  title: "Browse Prompts",
  description:
    "Browse 5,200+ AI prompts for coding, writing, analysis, creative projects, and more.",
};

export default function PromptsPage() {
  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-white">
          Prompt <span className="text-gradient">Library</span>
        </h1>
        <p className="text-sm text-slate-400">
          5,200+ high-quality prompts — search, filter, and copy instantly.
        </p>
      </div>

      {/* Client shell — holds search + filter + virtualized list */}
      <ErrorBoundary>
        <Suspense fallback={<SkeletonGrid count={12} />}>
          <PromptPageClient />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
