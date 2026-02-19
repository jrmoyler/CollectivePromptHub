import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import type { FilterState, Category, SortOption, SupportedModel, Difficulty } from "../types";

interface FilterStore extends FilterState {
  setSearch: (_search: string) => void;
  setCategory: (_category: Category | "All") => void;
  setSort: (_sort: SortOption) => void;
  setModel: (_model: SupportedModel | "All") => void;
  setDifficulty: (_difficulty: Difficulty | "All") => void;
  resetFilters: () => void;
  hasActiveFilters: () => boolean;
}

const DEFAULTS: FilterState = {
  search: "",
  category: "All",
  sort: "newest",
  model: "All",
  difficulty: "All",
};

export const useFilterStore = create<FilterStore>()(
  subscribeWithSelector((set, get) => ({
    ...DEFAULTS,

    setSearch: (search) => set({ search }),
    setCategory: (category) => set({ category }),
    setSort: (sort) => set({ sort }),
    setModel: (model) => set({ model }),
    setDifficulty: (difficulty) => set({ difficulty }),

    resetFilters: () => set(DEFAULTS),

    hasActiveFilters: () => {
      const { search, category, sort, model, difficulty } = get();
      return (
        search !== "" ||
        category !== "All" ||
        sort !== "newest" ||
        model !== "All" ||
        difficulty !== "All"
      );
    },
  }))
);
