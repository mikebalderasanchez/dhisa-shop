"use client";

import { Heart } from "lucide-react";
import { useFavoritesStore } from "@/lib/favorites-store";
import { cn } from "@/lib/utils";

type FavoriteButtonProps = {
  productId: string;
  productName?: string;
  className?: string;
  size?: "sm" | "md";
};

export function FavoriteButton({
  productId,
  productName,
  className,
  size = "md",
}: FavoriteButtonProps) {
  const ids = useFavoritesStore((s) => s.ids);
  const toggle = useFavoritesStore((s) => s.toggle);
  const active = ids.includes(productId);
  const iconSize = size === "sm" ? 16 : 20;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(productId);
      }}
      className={cn(
        "inline-flex items-center justify-center rounded-full border transition-colors",
        size === "sm" ? "w-8 h-8" : "w-10 h-10",
        active
          ? "bg-red-50 border-red-200 text-red-500"
          : "bg-white/95 border-slate-200 text-slate-400 hover:text-red-500 hover:border-red-200",
        className,
      )}
      aria-pressed={active}
      aria-label={
        active
          ? `Quitar ${productName ?? "producto"} de favoritos`
          : `Agregar ${productName ?? "producto"} a favoritos`
      }
    >
      <Heart size={iconSize} fill={active ? "currentColor" : "none"} />
    </button>
  );
}
