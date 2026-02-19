"use client";

import { clsx } from "clsx";
import { useFilterStore } from "@/lib/store/filters";
import type {
  Category,
  SortOption,
  SupportedModel,
  Difficulty,
} from "@/lib/types";

const CATEGORIES: Array<Category | "All"> = [
  "All",
  "Coding",
  "Writing",
  "Analysis",
  "Creative",
  "Marketing",
  "Research",
  "Education",
  "Business",
  "Design",
  "Data Science",
  "DevOps",
  "Legal",
  "Finance",
  "Healthcare",
  "General",
];

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "most-used", label: "Most Used" },
  { value: "top-rated", label: "Top Rated" },
  { value: "alphabetical", label: "A–Z" },
];

const MODEL_OPTIONS: Array<SupportedModel | "All"> = [
  "All",
  "GPT-4",
  "GPT-3.5",
  "Claude 3 Opus",
  "Claude 3 Sonnet",
  "Claude 3 Haiku",
  "Gemini Pro",
  "Gemini Ultra",
  "Universal",
];

const DIFFICULTY_OPTIONS: Array<Difficulty | "All"> = [
  "All",
  "Beginner",
  "Intermediate",
  "Advanced",
  "Expert",
];

interface SelectProps {
  id: string;
  label: string;
  value: string;
  onChange: (_value: string) => void;
  options: Array<{ value: string; label: string }>;
}

function Select({ id, label, value, onChange, options }: SelectProps) {
  return (
    <div className="flex flex-col gap-1 min-w-0">
      <label htmlFor={id} className="text-xs text-slate-500 font-medium">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={clsx(
          "input text-xs py-1.5 pr-8 appearance-none cursor-pointer",
          "bg-[image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E\")] bg-no-repeat bg-[right_8px_center] bg-[length:14px]"
        )}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

interface FilterBarProps {
  total: number;
  isLoading?: boolean;
}

export function FilterBar({ total, isLoading }: FilterBarProps) {
  const { category, sort, model, difficulty, hasActiveFilters, resetFilters } =
    useFilterStore();
  const setCategory = useFilterStore((s) => s.setCategory);
  const setSort = useFilterStore((s) => s.setSort);
  const setModel = useFilterStore((s) => s.setModel);
  const setDifficulty = useFilterStore((s) => s.setDifficulty);

  const active = hasActiveFilters();

  return (
    <div className="space-y-3">
      {/* Category pills — horizontal scroll */}
      <div
        className="flex gap-2 overflow-x-auto scrollbar-hide pb-1"
        role="group"
        aria-label="Filter by category"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            aria-pressed={category === cat}
            className={clsx(
              "shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150",
              "focus:outline-none focus:ring-2 focus:ring-brand-500/50",
              category === cat
                ? "bg-brand-600 text-white shadow-sm shadow-brand-600/30"
                : "bg-surface-card border border-surface-border text-slate-400 hover:text-white hover:border-brand-600/40"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Secondary filters + result count */}
      <div className="flex flex-wrap items-end gap-3 justify-between">
        <div className="flex flex-wrap gap-3">
          <Select
            id="sort-filter"
            label="Sort by"
            value={sort}
            onChange={(v) => setSort(v as SortOption)}
            options={SORT_OPTIONS}
          />
          <Select
            id="model-filter"
            label="Model"
            value={model}
            onChange={(v) => setModel(v as SupportedModel | "All")}
            options={MODEL_OPTIONS.map((m) => ({ value: m, label: m }))}
          />
          <Select
            id="difficulty-filter"
            label="Level"
            value={difficulty}
            onChange={(v) => setDifficulty(v as Difficulty | "All")}
            options={DIFFICULTY_OPTIONS.map((d) => ({ value: d, label: d }))}
          />
        </div>

        <div className="flex items-center gap-3">
          {active && (
            <button
              onClick={resetFilters}
              className="text-xs text-brand-400 hover:text-brand-300 transition-colors duration-150 focus:outline-none"
            >
              Clear filters
            </button>
          )}
          <span className="text-xs text-slate-500" aria-live="polite">
            {isLoading ? (
              <span className="animate-pulse">Searching...</span>
            ) : (
              <>{total.toLocaleString()} prompts</>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
