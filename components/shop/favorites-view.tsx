"use client";

import Link from "next/link";
import {
  getFavoriteProducts,
  useFavoritesStore,
} from "@/lib/favorites-store";
import { ProductCard } from "./product-card";

export function FavoritesView() {
  const ids = useFavoritesStore((s) => s.ids);
  const clear = useFavoritesStore((s) => s.clear);
  const products = getFavoriteProducts(ids);

  if (products.length === 0) {
    return (
      <div className="py-20 text-center border border-dashed border-slate-200 rounded-sm">
        <p className="text-lg font-bold text-slate-800 mb-2">
          Aún no tienes favoritos
        </p>
        <p className="text-sm text-slate-500 mb-6">
          Marca productos con el corazón para guardarlos aquí.
        </p>
        <Link
          href="/tienda"
          className="inline-flex px-6 py-2.5 text-sm font-bold uppercase bg-dhisa-primary text-white hover:bg-dhisa-dark transition-colors rounded-sm"
        >
          Ir a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-500">
          {products.length} producto{products.length === 1 ? "" : "s"}
        </p>
        <button
          type="button"
          onClick={clear}
          className="text-xs font-bold uppercase text-slate-400 hover:text-red-500 transition-colors"
        >
          Vaciar favoritos
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
