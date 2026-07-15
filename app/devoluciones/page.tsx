import type { Metadata } from "next";
import Link from "next/link";
import { ShopPageShell } from "@/components/shop/shop-page-shell";

export const metadata: Metadata = {
  title: "Política de devoluciones | DHISA",
  description:
    "Proceso de devoluciones DHISA: solicitud, validación técnica, resolución y seguimiento postventa.",
};

const steps = [
  {
    n: "01",
    title: "Solicitud de devolución",
    text: "El cliente reporta el caso indicando número de pedido, SKU, cantidad y motivo (producto incorrecto, defecto aparente o incidencia en entrega). Puede hacerlo vía teléfono, correo o formulario de contacto.",
  },
  {
    n: "02",
    title: "Validación técnica del producto",
    text: "Nuestro equipo técnico revisa el estado del producto, empaque, evidencia fotográfica y condiciones de uso. Se determina si aplica garantía, cambio o rechazo de la solicitud.",
  },
  {
    n: "03",
    title: "Resolución del caso",
    text: "Según el dictamen se gestiona reemplazo, reparación o reembolso/nota de crédito, de acuerdo con las políticas comerciales y el tipo de mercancía (herramientas, metrología o maquinaria).",
  },
  {
    n: "04",
    title: "Seguimiento postventa",
    text: "Un asesor da seguimiento hasta el cierre del caso, confirma la recepción del reemplazo o el ajuste documental, y registra la experiencia para mejora continua del servicio.",
  },
];

export default function DevolucionesPage() {
  return (
    <ShopPageShell
      title="Política de devoluciones"
      subtitle="Proceso propuesto de postventa para solicitudes industriales de DHISA."
      eyebrow="Servicio"
    >
      <div className="max-w-3xl space-y-8">
        <p className="text-slate-600 text-sm md:text-base leading-relaxed">
          En DHISA buscamos resolver incidencias de manera ágil y transparente.
          El siguiente flujo describe el proceso estándar de devoluciones para
          pedidos realizados a través de la tienda simulada o por canales
          comerciales tradicionales.
        </p>

        <ol className="space-y-6">
          {steps.map((step) => (
            <li
              key={step.n}
              className="border border-slate-100 bg-white p-6 rounded-sm flex gap-5"
            >
              <span className="text-xs font-mono font-bold text-slate-300 shrink-0">
                {step.n}
              </span>
              <div>
                <h2 className="text-base font-bold text-slate-900 mb-2">
                  {step.title}
                </h2>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className="text-xs text-slate-400 leading-relaxed">
          Nota: los plazos y condiciones definitivas pueden variar según el tipo
          de producto, marca y políticas del fabricante. Esta sección forma
          parte del simulador de tienda y no constituye un contrato de garantía.
        </p>

        <Link
          href="/#contacto"
          className="inline-flex px-6 py-2.5 text-sm font-bold uppercase bg-dhisa-primary text-white hover:bg-dhisa-dark transition-colors rounded-sm"
        >
          Solicitar devolución
        </Link>
      </div>
    </ShopPageShell>
  );
}
