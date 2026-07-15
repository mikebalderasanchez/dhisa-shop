"use client";

import { useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import type { ProductAvailability } from "@/lib/products";

export function AddToCartButton({
  productId,
  availability,
}: {
  productId: string;
  availability: ProductAvailability;
}) {
  const addItem = useCartStore((s) => s.addItem);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const disabled = availability === "out_of_stock";

  const handleAdd = () => {
    addItem(productId, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center border border-slate-200 rounded-sm">
        <button
          type="button"
          disabled={disabled || qty <= 1}
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="w-10 h-10 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
          aria-label="Disminuir cantidad"
        >
          −
        </button>
        <span className="w-10 text-center text-sm font-bold">{qty}</span>
        <button
          type="button"
          disabled={disabled}
          onClick={() => setQty((q) => q + 1)}
          className="w-10 h-10 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
          aria-label="Aumentar cantidad"
        >
          +
        </button>
      </div>
      <button
        type="button"
        disabled={disabled}
        onClick={handleAdd}
        className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-bold uppercase bg-dhisa-primary text-white hover:bg-dhisa-dark disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors rounded-sm shadow-lg shadow-blue-500/20"
      >
        {added ? (
          <>
            <Check size={16} /> Agregado
          </>
        ) : (
          <>
            <ShoppingCart size={16} /> Agregar al carrito
          </>
        )}
      </button>
    </div>
  );
}
