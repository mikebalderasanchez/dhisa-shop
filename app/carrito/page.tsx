import type { Metadata } from "next";
import { CartView } from "@/components/shop/cart-view";
import { ShopPageShell } from "@/components/shop/shop-page-shell";

export const metadata: Metadata = {
  title: "Carrito | DHISA",
  description: "Revise su carrito de compras industrial DHISA.",
};

export default function CarritoPage() {
  return (
    <ShopPageShell
      title="Carrito de compras"
      subtitle="Modifique cantidades, vacíe el carrito o continúe al checkout simulado."
      eyebrow="Pedido"
    >
      <CartView />
    </ShopPageShell>
  );
}
