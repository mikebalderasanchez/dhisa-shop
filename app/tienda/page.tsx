import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogView } from "@/components/shop/catalog-view";
import { ShopPageShell } from "@/components/shop/shop-page-shell";

export const metadata: Metadata = {
  title: "Tienda | DHISA",
  description:
    "Catálogo industrial DHISA: herramientas de carburo, HSS, medición, sujeción y maquinaria.",
};

export default function TiendaPage() {
  return (
    <ShopPageShell
      title="Catálogo industrial"
      subtitle="Navegue por categorías, busque por SKU o marca y solicite su pedido simulado. Precios de referencia en MXN."
      eyebrow="Productos"
    >
      <Suspense
        fallback={
          <p className="text-sm text-slate-500 py-10">Cargando catálogo…</p>
        }
      >
        <CatalogView />
      </Suspense>
    </ShopPageShell>
  );
}
