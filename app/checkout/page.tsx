import type { Metadata } from "next";
import { CheckoutForm } from "@/components/shop/checkout-form";
import { ShopPageShell } from "@/components/shop/shop-page-shell";

export const metadata: Metadata = {
  title: "Checkout | DHISA",
  description: "Complete sus datos para confirmar el pedido simulado DHISA.",
};

export default function CheckoutPage() {
  return (
    <ShopPageShell
      title="Checkout"
      subtitle="Ingrese los datos de su empresa. La compra es una simulación; un asesor dará seguimiento."
      eyebrow="Compra simulada"
    >
      <CheckoutForm />
    </ShopPageShell>
  );
}
