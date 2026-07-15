"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/products";

export function OrderConfirmation() {
  const lastOrder = useCartStore((s) => s.lastOrder);

  if (!lastOrder) {
    return (
      <div className="py-20 text-center border border-dashed border-slate-200 rounded-sm">
        <p className="text-lg font-bold text-slate-800 mb-2">
          No hay un pedido reciente
        </p>
        <Link
          href="/tienda"
          className="inline-flex mt-4 px-6 py-2.5 text-sm font-bold uppercase bg-dhisa-primary text-white hover:bg-dhisa-dark transition-colors rounded-sm"
        >
          Ir a la tienda
        </Link>
      </div>
    );
  }

  const dateLabel = new Date(lastOrder.date).toLocaleString("es-MX", {
    dateStyle: "long",
    timeStyle: "short",
  });

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-green-50 text-green-600">
          <CheckCircle2 size={32} />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Pedido confirmado
        </h1>
        <p className="text-slate-600 text-sm leading-relaxed max-w-md mx-auto">
          Gracias por su solicitud. Un asesor comercial de DHISA se pondrá en
          contacto para confirmar disponibilidad, tiempos de entrega y
          condiciones de facturación.
        </p>
      </div>

      <div className="border border-slate-100 bg-white rounded-sm p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs font-bold uppercase text-slate-400 mb-1">
              Número de pedido
            </p>
            <p className="font-mono font-bold text-dhisa-dark text-lg">
              {lastOrder.orderNumber}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase text-slate-400 mb-1">
              Fecha
            </p>
            <p className="font-medium text-slate-800">{dateLabel}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs font-bold uppercase text-slate-400 mb-1">
              Cliente
            </p>
            <p className="font-medium text-slate-800">
              {lastOrder.customer.name} — {lastOrder.customer.company}
            </p>
            <p className="text-slate-500">
              {lastOrder.customer.email} · {lastOrder.customer.phone}
            </p>
            <p className="text-slate-500 mt-1">{lastOrder.customer.address}</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase text-slate-400 mb-3">
            Resumen de productos
          </p>
          <ul className="divide-y divide-slate-100 border border-slate-100 rounded-sm">
            {lastOrder.items.map((item) => (
              <li
                key={item.productId}
                className="flex justify-between gap-4 px-4 py-3 text-sm"
              >
                <div>
                  <p className="font-medium text-slate-800">{item.name}</p>
                  <p className="text-[11px] text-slate-400 font-mono">
                    {item.sku} · {item.brand} · ×{item.quantity}
                  </p>
                </div>
                <p className="font-bold text-slate-900 shrink-0">
                  {formatPrice(item.lineTotal)}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2 text-sm pt-2">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal</span>
            <span>{formatPrice(lastOrder.subtotal)}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>IVA</span>
            <span>{formatPrice(lastOrder.tax)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold text-slate-900 border-t border-slate-100 pt-3">
            <span>Total</span>
            <span>{formatPrice(lastOrder.total)}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/tienda"
          className="inline-flex justify-center px-6 py-2.5 text-sm font-bold uppercase bg-dhisa-primary text-white hover:bg-dhisa-dark transition-colors rounded-sm"
        >
          Seguir comprando
        </Link>
        <Link
          href="/#contacto"
          className="inline-flex justify-center px-6 py-2.5 text-sm font-bold uppercase border border-slate-200 text-slate-700 hover:border-dhisa-primary hover:text-dhisa-primary transition-colors rounded-sm"
        >
          Contactar a ventas
        </Link>
      </div>
    </div>
  );
}
