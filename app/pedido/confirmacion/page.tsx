import type { Metadata } from "next";
import { OrderConfirmation } from "@/components/shop/order-confirmation";

export const metadata: Metadata = {
  title: "Pedido confirmado | DHISA",
  description: "Confirmación de pedido simulado DHISA.",
};

export default function PedidoConfirmacionPage() {
  return (
    <div className="pt-28 pb-20 min-h-screen bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <OrderConfirmation />
      </div>
    </div>
  );
}
