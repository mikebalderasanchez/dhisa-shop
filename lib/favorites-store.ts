"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProductById, type Product } from "./products";

type FavoritesState = {
  ids: string[];
  toggle: (productId: string) => void;
  add: (productId: string) => void;
  remove: (productId: string) => void;
  clear: () => void;
  isFavorite: (productId: string) => boolean;
};

export function getFavoriteProducts(ids: string[]): Product[] {
  return ids
    .map((id) => getProductById(id))
    .filter((p): p is Product => Boolean(p));
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (productId) => {
        const { ids } = get();
        if (ids.includes(productId)) {
          set({ ids: ids.filter((id) => id !== productId) });
        } else {
          set({ ids: [...ids, productId] });
        }
      },
      add: (productId) => {
        const { ids } = get();
        if (!ids.includes(productId)) {
          set({ ids: [...ids, productId] });
        }
      },
      remove: (productId) => {
        set({ ids: get().ids.filter((id) => id !== productId) });
      },
      clear: () => set({ ids: [] }),
      isFavorite: (productId) => get().ids.includes(productId),
    }),
    {
      name: "dhisa-favorites",
      partialize: (state) => ({ ids: state.ids }),
    },
  ),
);
