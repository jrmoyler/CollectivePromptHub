import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { FavoritesStore } from "../types";

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      ids: new Set<string>(),
      hydrated: false,

      setHydrated: () => set({ hydrated: true }),

      addFavorite: (id: string) =>
        set((state) => ({ ids: new Set([...state.ids, id]) })),

      removeFavorite: (id: string) =>
        set((state) => {
          const next = new Set(state.ids);
          next.delete(id);
          return { ids: next };
        }),

      toggleFavorite: (id: string) => {
        const { ids, addFavorite, removeFavorite } = get();
        if (ids.has(id)) {
          removeFavorite(id);
        } else {
          addFavorite(id);
        }
      },

      isFavorite: (id: string) => get().ids.has(id),
    }),
    {
      name: "prompt-vault-favorites",
      // Serialize/deserialize Set properly
      storage: {
        getItem: (name) => {
          const value = localStorage.getItem(name);
          if (!value) return null;
          const parsed = JSON.parse(value);
          return {
            ...parsed,
            state: {
              ...parsed.state,
              ids: new Set(parsed.state.ids ?? []),
            },
          };
        },
        setItem: (name, value) => {
          const serialized = {
            ...value,
            state: {
              ...value.state,
              ids: [...value.state.ids],
            },
          };
          localStorage.setItem(name, JSON.stringify(serialized));
        },
        removeItem: (name) => localStorage.removeItem(name),
      },
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    }
  )
);
