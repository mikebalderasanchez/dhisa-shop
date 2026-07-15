"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  calcCartTotals,
  getCartLines,
  IVA_RATE,
  useCartStore,
  type CheckoutCustomer,
} from "@/lib/cart-store";
import { formatPrice } from "@/lib/products";

const emptyCustomer: CheckoutCustomer = {
  name: "",
  company: "",
  email: "",
  phone: "",
  address: "",
};

export function CheckoutForm() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const placeOrder = useCartStore((s) => s.placeOrder);
  const [customer, setCustomer] = useState<CheckoutCustomer>(emptyCustomer);
  const [error, setError] = useState("");

  const lines = getCartLines(items);
  const { subtotal, tax, total } = calcCartTotals(items);

  if (lines.length === 0) {
    return (
      <div className="py-20 text-center border border-dashed border-slate-200 rounded-sm">
        <p className="text-lg font-bold text-slate-800 mb-2">
          No hay productos para checkout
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

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (
      !customer.name.trim() ||
      !customer.company.trim() ||
      !customer.email.trim() ||
      !customer.phone.trim() ||
      !customer.address.trim()
    ) {
      setError("Por favor complete todos los campos.");
      return;
    }

    const order = placeOrder(customer);
    if (!order) {
      setError("No se pudo generar el pedido. Intente de nuevo.");
      return;
    }

    router.push("/pedido/confirmacion");
  };

  const field =
    "w-full px-4 py-3 text-sm border border-slate-200 rounded-sm bg-white focus:outline-none focus:border-dhisa-primary focus:ring-1 focus:ring-dhisa-primary";

  return (
    <form
      onSubmit={onSubmit}
      className="grid grid-cols-1 lg:grid-cols-3 gap-10"
    >
      <div className="lg:col-span-2 space-y-5">
        <h2 className="text-lg font-bold text-slate-900">Datos del cliente</h2>
        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-100 px-4 py-3 rounded-sm">
            {error}
          </p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1.5 sm:col-span-1">
            <span className="text-xs font-bold uppercase text-slate-500">
              Nombre
            </span>
            <input
              required
              className={field}
              value={customer.name}
              onChange={(e) =>
                setCustomer((c) => ({ ...c, name: e.target.value }))
              }
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs font-bold uppercase text-slate-500">
              Empresa
            </span>
            <input
              required
              className={field}
              value={customer.company}
              onChange={(e) =>
                setCustomer((c) => ({ ...c, company: e.target.value }))
              }
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs font-bold uppercase text-slate-500">
              Correo electrónico
            </span>
            <input
              required
              type="email"
              className={field}
              value={customer.email}
              onChange={(e) =>
                setCustomer((c) => ({ ...c, email: e.target.value }))
              }
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs font-bold uppercase text-slate-500">
              Teléfono
            </span>
            <input
              required
              type="tel"
              className={field}
              value={customer.phone}
              onChange={(e) =>
                setCustomer((c) => ({ ...c, phone: e.target.value }))
              }
            />
          </label>
          <label className="space-y-1.5 sm:col-span-2">
            <span className="text-xs font-bold uppercase text-slate-500">
              Dirección de entrega
            </span>
            <textarea
              required
              rows={3}
              className={field}
              value={customer.address}
              onChange={(e) =>
                setCustomer((c) => ({ ...c, address: e.target.value }))
              }
            />
          </label>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Esta es una compra simulada. No se procesará ningún pago real. Un
          asesor comercial de DHISA se pondrá en contacto para confirmar su
          pedido.
        </p>
      </div>

      <aside className="border border-slate-100 bg-slate-50 p-6 rounded-sm h-fit space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Pedido</h2>
        <ul className="space-y-3 max-h-64 overflow-y-auto">
          {lines.map(({ product, quantity, lineTotal }) => (
            <li
              key={product.id}
              className="flex justify-between gap-3 text-sm text-slate-600"
            >
              <span className="line-clamp-2">
                {product.name}{" "}
                <span className="text-slate-400">×{quantity}</span>
              </span>
              <span className="shrink-0 font-medium">
                {formatPrice(lineTotal)}
              </span>
            </li>
          ))}
        </ul>
        <div className="space-y-2 text-sm pt-3 border-t border-slate-200">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>IVA ({Math.round(IVA_RATE * 100)}%)</span>
            <span>{formatPrice(tax)}</span>
          </div>
          <div className="flex justify-between text-base font-bold text-slate-900">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
        <button
          type="submit"
          className="w-full px-6 py-3 text-sm font-bold uppercase bg-dhisa-primary text-white hover:bg-dhisa-dark transition-colors rounded-sm"
        >
          Confirmar pedido
        </button>
        <Link
          href="/carrito"
          className="block w-full text-center text-xs font-bold uppercase text-slate-500 hover:text-dhisa-primary"
        >
          Volver al carrito
        </Link>
      </aside>
    </form>
  );
}
