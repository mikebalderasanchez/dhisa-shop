"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import {
  formatPrice,
  getAvailabilityLabel,
  getCategoryLabel,
  type Product,
} from "@/lib/products";
import { useCartStore } from "@/lib/cart-store";
import { FavoriteButton } from "./favorite-button";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const canAdd = product.availability !== "out_of_stock";

  return (
    <article className="group flex flex-col border border-slate-100 bg-white rounded-sm hover:border-blue-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300">
      <div className="relative aspect-square bg-slate-50 overflow-hidden">
        <Link
          href={`/tienda/producto/${product.slug}`}
          className="absolute inset-0"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </Link>
        <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider bg-white/90 text-slate-600 px-2 py-1 z-10">
          {getCategoryLabel(product.category)}
        </span>
        <FavoriteButton
          productId={product.id}
          productName={product.name}
          size="sm"
          className="absolute top-3 right-3 z-10 shadow-sm"
        />
      </div>

      <div className="flex flex-col flex-1 p-5 gap-3">
        <div>
          <p className="text-xs font-bold text-dhisa-primary uppercase tracking-wide mb-1">
            {product.brand}
          </p>
          <Link href={`/tienda/producto/${product.slug}`}>
            <h3 className="text-sm font-bold text-slate-800 leading-snug hover:text-dhisa-primary transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>
          <p className="text-[11px] text-slate-400 font-mono mt-1">
            SKU: {product.sku}
          </p>
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 pt-2 border-t border-slate-50">
          <div>
            <p className="text-lg font-bold text-slate-900">
              {formatPrice(product.price)}
            </p>
            <p
              className={`text-[11px] font-medium ${
                product.availability === "in_stock"
                  ? "text-green-600"
                  : product.availability === "preorder"
                    ? "text-amber-600"
                    : "text-red-500"
              }`}
            >
              {getAvailabilityLabel(product.availability)}
            </p>
          </div>
          <button
            type="button"
            disabled={!canAdd}
            onClick={() => addItem(product.id)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase bg-dhisa-primary text-white hover:bg-dhisa-dark disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors rounded-sm"
            aria-label={`Agregar ${product.name} al carrito`}
          >
            <ShoppingCart size={14} />
            Agregar
          </button>
        </div>
      </div>
    </article>
  );
}
