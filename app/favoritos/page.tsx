import type { Metadata } from "next";
import { FavoritesView } from "@/components/shop/favorites-view";
import { ShopPageShell } from "@/components/shop/shop-page-shell";

export const metadata: Metadata = {
  title: "Favoritos | DHISA",
  description: "Productos guardados en favoritos de la tienda DHISA.",
};

export default function FavoritosPage() {
  return (
    <ShopPageShell
      title="Favoritos"
      subtitle="Productos que marcaste para consultarlos después."
      eyebrow="Lista"
    >
      <FavoritesView />
    </ShopPageShell>
  );
}
