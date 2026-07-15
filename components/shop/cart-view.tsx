"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import {
  calcCartTotals,
  getCartLines,
  IVA_RATE,
  useCartStore,
} from "@/lib/cart-store";
import { formatPrice } from "@/lib/products";

export function CartView() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);

  const lines = getCartLines(items);
  const { subtotal, tax, total } = calcCartTotals(items);

  if (lines.length === 0) {
    return (
      <div className="py-20 text-center border border-dashed border-slate-200 rounded-sm">
        <p className="text-lg font-bold text-slate-800 mb-2">
          Tu carrito está vacío
        </p>
        <p className="text-sm text-slate-500 mb-6">
          Explore el catálogo y agregue productos industriales.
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
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
      <div className="lg:col-span-2 space-y-4">
        <div className="flex justify-between items-center mb-2">
          <p className="text-sm text-slate-500">
            {lines.length} línea{lines.length === 1 ? "" : "s"}
          </p>
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-bold uppercase text-slate-400 hover:text-red-500 transition-colors"
          >
            Vaciar carrito
          </button>
        </div>

        {lines.map(({ product, quantity, lineTotal }) => (
          <div
            key={product.id}
            className="flex flex-col sm:flex-row gap-4 p-4 border border-slate-100 bg-white rounded-sm"
          >
            <Link
              href={`/tienda/producto/${product.slug}`}
              className="relative w-full sm:w-24 h-24 bg-slate-50 shrink-0"
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="96px"
              />
            </Link>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-dhisa-primary uppercase">
                {product.brand}
              </p>
              <Link
                href={`/tienda/producto/${product.slug}`}
                className="text-sm font-bold text-slate-800 hover:text-dhisa-primary line-clamp-2"
              >
                {product.name}
              </Link>
              <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                {product.sku}
              </p>
              <p className="text-sm font-bold text-slate-900 mt-2">
                {formatPrice(product.price)}
              </p>
            </div>
            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3">
              <div className="flex items-center border border-slate-200 rounded-sm">
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, quantity - 1)}
                  className="w-9 h-9 text-slate-600 hover:bg-slate-50"
                  aria-label="Disminuir"
                >
                  −
                </button>
                <span className="w-8 text-center text-sm font-bold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, quantity + 1)}
                  className="w-9 h-9 text-slate-600 hover:bg-slate-50"
                  aria-label="Aumentar"
                >
                  +
                </button>
              </div>
              <p className="text-sm font-bold text-slate-900">
                {formatPrice(lineTotal)}
              </p>
              <button
                type="button"
                onClick={() => removeItem(product.id)}
                className="text-slate-400 hover:text-red-500 transition-colors"
                aria-label="Eliminar del carrito"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <aside className="border border-slate-100 bg-slate-50 p-6 rounded-sm h-fit space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Resumen</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal</span>
            <span className="font-medium">{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>IVA ({Math.round(IVA_RATE * 100)}%)</span>
            <span className="font-medium">{formatPrice(tax)}</span>
          </div>
          <div className="flex justify-between text-base font-bold text-slate-900 pt-3 border-t border-slate-200">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
        <Link
          href="/checkout"
          className="block w-full text-center px-6 py-3 text-sm font-bold uppercase bg-dhisa-primary text-white hover:bg-dhisa-dark transition-colors rounded-sm"
        >
          Finalizar compra
        </Link>
        <Link
          href="/tienda"
          className="block w-full text-center text-xs font-bold uppercase text-slate-500 hover:text-dhisa-primary"
        >
          Seguir comprando
        </Link>
      </aside>
    </div>
  );
}
