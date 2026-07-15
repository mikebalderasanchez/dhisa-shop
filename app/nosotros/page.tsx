import type { Metadata } from "next";
import Link from "next/link";
import { ShopPageShell } from "@/components/shop/shop-page-shell";

export const metadata: Metadata = {
  title: "Nosotros | DHISA",
  description:
    "DHISA Distribuidora de Herramientas Industriales: soluciones para la industria metalmecánica.",
};

export default function NosotrosPage() {
  return (
    <ShopPageShell
      title="Nosotros"
      subtitle="Distribuidora de herramientas y maquinaria para la industria metalmecánica en México."
      eyebrow="Empresa"
    >
      <div className="max-w-3xl space-y-8 text-slate-600 text-sm md:text-base leading-relaxed">
        <p>
          DHISA (Distribuidora de Herramientas Industriales S.A. de C.V.)
          comercializa soluciones de corte, medición, sujeción y maquinaria
          para talleres y plantas de la industria metalmecánica. Trabajamos con
          marcas líderes para ofrecer disponibilidad, asesoría técnica y
          acompañamiento comercial.
        </p>
        <p>
          Nuestra propuesta combina catálogo amplio —carburo, HSS, metrología,
          sistemas de fijación y equipos CNC/convencional— con servicio de
          mantenimiento industrial especializado.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
          {[
            {
              title: "Catálogo",
              text: "Herramientas y equipos de marcas reconocidas.",
            },
            {
              title: "Asesoría",
              text: "Soporte técnico para la selección correcta de producto.",
            },
            {
              title: "Postventa",
              text: "Seguimiento, devoluciones y mantenimiento.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="border border-slate-100 bg-slate-50 p-5 rounded-sm"
            >
              <h2 className="text-sm font-bold uppercase text-slate-900 mb-2">
                {item.title}
              </h2>
              <p className="text-sm text-slate-500">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 pt-4">
          <Link
            href="/tienda"
            className="inline-flex px-6 py-2.5 text-sm font-bold uppercase bg-dhisa-primary text-white hover:bg-dhisa-dark transition-colors rounded-sm"
          >
            Ver tienda
          </Link>
          <Link
            href="/#contacto"
            className="inline-flex px-6 py-2.5 text-sm font-bold uppercase border border-slate-200 text-slate-700 hover:border-dhisa-primary hover:text-dhisa-primary transition-colors rounded-sm"
          >
            Contacto
          </Link>
        </div>
      </div>
    </ShopPageShell>
  );
}
