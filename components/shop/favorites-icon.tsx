"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useSyncExternalStore } from "react";
import { useFavoritesStore } from "@/lib/favorites-store";

function useFavoritesCount() {
  return useSyncExternalStore(
    useFavoritesStore.subscribe,
    () => useFavoritesStore.getState().ids.length,
    () => 0,
  );
}

export function FavoritesIcon() {
  const count = useFavoritesCount();

  return (
    <Link
      href="/favoritos"
      className="relative inline-flex items-center justify-center text-gray-600 hover:text-dhisa-primary transition-colors"
      aria-label={`Favoritos${count > 0 ? `, ${count} productos` : ""}`}
    >
      <Heart size={20} />
      {count > 0 && (
        <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[10px] font-bold bg-dhisa-primary text-white rounded-full">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
