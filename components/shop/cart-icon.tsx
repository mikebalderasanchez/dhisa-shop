"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useSyncExternalStore } from "react";
import { getCartItemCount, useCartStore } from "@/lib/cart-store";

function useCartCount() {
  return useSyncExternalStore(
    useCartStore.subscribe,
    () => getCartItemCount(useCartStore.getState().items),
    () => 0,
  );
}

export function CartIcon() {
  const count = useCartCount();

  return (
    <Link
      href="/carrito"
      className="relative inline-flex items-center justify-center text-gray-600 hover:text-dhisa-primary transition-colors"
      aria-label={`Carrito de compras${count > 0 ? `, ${count} artículos` : ""}`}
    >
      <ShoppingCart size={20} />
      {count > 0 && (
        <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[10px] font-bold bg-dhisa-primary text-white rounded-full">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
