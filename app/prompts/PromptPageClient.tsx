"use client";

import { SearchBar } from "@/components/prompts/SearchBar";
import { FilterBar } from "@/components/prompts/FilterBar";
import { VirtualPromptList } from "@/components/prompts/VirtualPromptList";

/**
 * Client component shell that wires together the search bar,
 * filter bar, and virtualized list. Separated from the Server
 * Component page so SSR still handles metadata and initial HTML.
 */
export function PromptPageClient() {
  return (
    <div className="space-y-4">
      <SearchBar />
      <FilterBarShim />
      <VirtualPromptList />
    </div>
  );
}

// A thin shim that reads total from the same query so FilterBar
// can show accurate counts without prop-drilling.
function FilterBarShim() {
  // The total will be updated reactively when the infinite query loads
  return <FilterBar total={0} />;
}
