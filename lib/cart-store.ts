"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProductById, type Product } from "./products";

export type CartItem = {
  productId: string;
  quantity: number;
};

export type CheckoutCustomer = {
  name: string;
  company: string;
  email: string;
  phone: string;
  address: string;
};

export type SimulatedOrder = {
  orderNumber: string;
  date: string;
  customer: CheckoutCustomer;
  items: {
    productId: string;
    name: string;
    sku: string;
    brand: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }[];
  subtotal: number;
  tax: number;
  total: number;
};

type CartState = {
  items: CartItem[];
  lastOrder: SimulatedOrder | null;
  addItem: (productId: string, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  setLastOrder: (order: SimulatedOrder | null) => void;
  placeOrder: (customer: CheckoutCustomer) => SimulatedOrder | null;
};

export const IVA_RATE = 0.16;

export function getCartLines(items: CartItem[]): {
  product: Product;
  quantity: number;
  lineTotal: number;
}[] {
  return items
    .map((item) => {
      const product = getProductById(item.productId);
      if (!product) return null;
      return {
        product,
        quantity: item.quantity,
        lineTotal: product.price * item.quantity,
      };
    })
    .filter((line): line is NonNullable<typeof line> => line !== null);
}

export function calcCartTotals(items: CartItem[]) {
  const subtotal = getCartLines(items).reduce(
    (sum, line) => sum + line.lineTotal,
    0,
  );
  const tax = Math.round(subtotal * IVA_RATE * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;
  return { subtotal, tax, total };
}

export function getCartItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

function generateOrderNumber(): string {
  const n = Math.floor(100000 + Math.random() * 900000);
  return `DHISA-${n}`;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      lastOrder: null,
      addItem: (productId, quantity = 1) => {
        const product = getProductById(productId);
        if (!product || product.availability === "out_of_stock") return;

        set((state) => {
          const existing = state.items.find((i) => i.productId === productId);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === productId
                  ? { ...i, quantity: i.quantity + quantity }
                  : i,
              ),
            };
          }
          return {
            items: [...state.items, { productId, quantity }],
          };
        });
      },
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId ? { ...i, quantity } : i,
          ),
        }));
      },
      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        }));
      },
      clearCart: () => set({ items: [] }),
      setLastOrder: (order) => set({ lastOrder: order }),
      placeOrder: (customer) => {
        const { items } = get();
        const lines = getCartLines(items);
        if (lines.length === 0) return null;

        const { subtotal, tax, total } = calcCartTotals(items);
        const order: SimulatedOrder = {
          orderNumber: generateOrderNumber(),
          date: new Date().toISOString(),
          customer,
          items: lines.map((line) => ({
            productId: line.product.id,
            name: line.product.name,
            sku: line.product.sku,
            brand: line.product.brand,
            quantity: line.quantity,
            unitPrice: line.product.price,
            lineTotal: line.lineTotal,
          })),
          subtotal,
          tax,
          total,
        };

        set({ items: [], lastOrder: order });
        return order;
      },
    }),
    {
      name: "dhisa-cart",
      partialize: (state) => ({
        items: state.items,
        lastOrder: state.lastOrder,
      }),
    },
  ),
);
