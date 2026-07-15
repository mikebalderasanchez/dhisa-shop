"use client";

import { motion } from "framer-motion";
import {
  Diamond,
  Settings,
  Component,
  Scissors,
  Ruler,
  Anchor,
  Wrench,
  Download,
  Layers,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

const servicesData = [
  {
    id: "01",
    title: "Carburo",
    slug: "carburo",
    icon: Diamond,
    desc: "Herramientas de alto rendimiento",
    items: [
      "Cortadores verticales",
      "Brocas",
      "Rimas",
      "Buriles de pastilla",
      "Avellanadores",
      "Insertos",
    ],
  },
  {
    id: "02",
    title: "Maquinaria",
    slug: "maquinaria",
    icon: Settings,
    desc: "Equipos CNC y Convencional",
    items: [
      "Fresadoras",
      "Tornos",
      "Rectificadoras",
      "Sierra cintas",
      "Afiladora",
      "Electroerosionadoras",
      "Centros de maquinado",
      "Tornos CNC",
    ],
  },
  {
    id: "03",
    title: "Accesorios",
    slug: "accesorios",
    icon: Component,
    desc: "Complementos",
    items: [
      "Regletas",
      "Avance",
      "Barras paralelas",
      "Tirantes para fresadora",
      "Refacciones para avance",
      "Refacciones para maquinaria",
    ],
  },
  {
    id: "04",
    title: "Corte HSS",
    slug: "corte-hss",
    icon: Scissors,
    desc: "Acero de alta velocidad",
    items: [
      "Brocas",
      "Rimas",
      "Avellanadores",
      "Dados tarraja",
      "Machuelos",
      "Inserto helicoil",
      "Cortadores verticales",
      "Cola cola de milano",
      "Cortador woodruff",
      "Segueta tipo banda",
    ],
  },
  {
    id: "05",
    title: "Medición",
    slug: "medicion",
    icon: Ruler,
    desc: "Metrología de precisión",
    items: [
      "Micrómetros",
      "Calibrador de alturas",
      "Indicador de caratula",
      "Indicador de pestaña",
      "Escuadras",
      "Transportadores",
      "Telescópicos",
      "Gages",
      "Mesas de granito",
    ],
  },
  {
    id: "06",
    title: "Sujeción",
    slug: "sujecion",
    icon: Anchor,
    desc: "Sistemas de fijación",
    items: [
      "Boquillas",
      "Cono portaboquillas",
      "Cono para cortador",
      "Broqueros",
      "Pernos de retención",
      "Adaptadores",
      "Tuercas ER",
      "Prensas",
      "Chucks",
      "Cabezales divisores",
      "Bases magneticas",
    ],
  },
];

export function Services() {
  return (
    <section
      className="py-24 bg-white relative font-sans border-t border-slate-50"
      id="productos"
    >
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f8fafc_1px,transparent_1px),linear-gradient(to_bottom,#f8fafc_1px,transparent_1px)] bg-size[60px_60px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-slate-100 pb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-blue-800">
              <Layers size={18} />
              <span className="font-bold text-xs uppercase tracking-widest text-slate-400">
                División de Productos
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-none">
              Catálogo <span className="text-blue-700">Industrial</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/tienda"
              className="px-5 py-2.5 bg-dhisa-primary text-white text-xs font-bold uppercase hover:bg-dhisa-dark transition-colors flex items-center gap-2 rounded-sm shadow-lg shadow-blue-500/20"
            >
              Ver tienda en línea
            </Link>
            <Link
              href="/CATALOGO-DHISA.pdf"
              download
              className="px-5 py-2.5 bg-slate-900 text-white text-xs font-bold uppercase hover:bg-blue-800 transition-colors flex items-center gap-2 rounded-sm shadow-lg shadow-slate-200"
            >
              <Download size={16} /> Descargar Catálogo
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((item, index) => (
            <TechCard key={item.id} data={item} index={index} />
          ))}
          <MaintenanceModule />
        </div>
      </div>
    </section>
  );
}

function TechCard({
  data,
  index,
}: {
  data: (typeof servicesData)[number];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group relative bg-white border border-slate-100 p-8 hover:shadow-xl hover:shadow-slate-200/50 hover:border-blue-100 transition-all duration-300 rounded-sm"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="bg-slate-50 p-3 rounded-md group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors text-slate-400">
          <data.icon size={26} strokeWidth={1.5} />
        </div>
        <span className="text-xs font-medium text-slate-300 font-mono">
          {data.id}
        </span>
      </div>

      <h3 className="text-lg font-bold text-slate-800 mb-1 uppercase tracking-tight">
        {data.title}
      </h3>
      <p className="text-xs text-slate-500 font-medium mb-6 pb-4 border-b border-slate-50">
        {data.desc}
      </p>

      <ul className="space-y-3 mb-6">
        {data.items.map((item: string, i: number) => (
          <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
            <span className="w-1 h-1 bg-slate-300 mt-2 rounded-full group-hover:bg-blue-500 transition-colors" />
            <span className="leading-snug">{item}</span>
          </li>
        ))}
      </ul>

      <Link
        href={`/tienda?categoria=${data.slug}`}
        className="text-xs font-bold uppercase tracking-wide text-dhisa-primary hover:text-dhisa-dark transition-colors"
      >
        Ver en tienda →
      </Link>
    </motion.div>
  );
}

function MaintenanceModule() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="md:col-span-2 lg:col-span-1 relative bg-[#1e293b] p-8 rounded-sm group overflow-hidden flex flex-col justify-between"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-600 text-white p-2 rounded-md">
            <Wrench size={24} />
          </div>
          <span className="text-blue-200 font-bold text-xs uppercase tracking-wider">
            Servicio Especializado
          </span>
        </div>

        <h3 className="text-2xl font-bold text-white mb-3">
          Mantenimiento Industrial
        </h3>
        <p className="text-slate-400 text-sm mb-6 leading-relaxed">
          Ofrecemos servicios especializados para la industria metalmecánica y
          energética, garantizando el óptimo desempeño y la eficiencia operativa
          de sus equipos e instalaciones.
        </p>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-3">
            <CheckCircle2 size={16} className="text-green-500" />
            <span className="text-slate-300 text-sm">Respuesta en 24h</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
