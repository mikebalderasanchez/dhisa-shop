"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Factory,
  Wrench,
  Hammer,
  Cog,
  Package,
  Drill,
  Ruler,
  Paintbrush,
  Award,
  CheckCircle2,
  LucideIcon,
  CarIcon,
  PlaneIcon,
  HardHat,
  Sprout,
  WashingMachine,
  Zap,
} from "lucide-react";

const companies = [
  {
    id: 1,
    x: -280,
    y: -280,
    icon: CarIcon,
    label: "Automotriz",
    tool: Wrench,
  },
  {
    id: 2,
    x: -280,
    y: -80,
    icon: PlaneIcon,
    label: "Aeronáutica",
    tool: Hammer,
  },
  {
    id: 3,
    x: -300,
    y: 200,
    icon: HardHat,
    label: "Construcción",
    tool: Drill,
  },
  { id: 4, x: 300, y: -260, icon: Factory, label: "Manufactura", tool: Cog },
  {
    id: 5,
    x: 240,
    y: 0,
    icon: Factory,
    label: "Maquinaria",
    tool: Ruler,
  },
  { id: 6, x: 280, y: 200, icon: Sprout, label: "Agrícola", tool: Sprout },
  {
    id: 7,
    x: 0,
    y: -350,
    icon: Cog,
    label: "Electrodomésticos",
    tool: WashingMachine,
  },
  {
    id: 8,
    x: 0,
    y: 300,
    icon: Zap,
    label: "Energía",
    tool: Paintbrush,
  },
];

export function Hero() {
  return (
    <section className="relative w-full min-h-237.5 bg-white overflow-hidden flex pt-28 pb-20">
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute inset-0 bg-slate-50/50" />

        <div className="absolute top-[-10%] right-[-10%] size-175 rounded-full bg-blue-100/60 blur-[120px] mix-blend-multiply" />
        <div className="absolute bottom-[-10%] left-[-10%] size-150 rounded-full bg-blue-200/40 blur-[120px] mix-blend-multiply" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0077c805_1px,transparent_1px),linear-gradient(to_bottom,#0077c805_1px,transparent_1px)] bg-size-[40px_40px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-20 h-full">
        <div className="grid lg:grid-cols-2 gap-12 h-full w-full">
          <div className="flex flex-col gap-8 items-start max-w-xl">
            {/* Badge 15 Años */}
            <motion.div className="group flex items-center gap-3 bg-white border border-blue-100 px-1 py-1 pr-5 rounded-full hover:border-yellow-500/30 transition-colors shadow-sm mt-6">
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-white shadow-md">
                <Award size={20} />
              </div>
              <div className="flex flex-col items-center">
                <span className="text-yellow-600 font-bold text-sm leading-none">
                  15 Años de Experiencia
                </span>
              </div>
            </motion.div>

            <h1 className="text-4xl lg:text-7xl font-black text-[#22325C] leading-tight tracking-tight">
              NOSOTROS NO
              <br /> VENDEMOS HERRAMIENTAS <br />
              <span className="text-blue-600">VENDEMOS SOLUCIONES</span>
            </h1>

            <p className="text-gray-600 leading-relaxed border-l-4 border-blue-500/30 pl-3 lg:pl-6">
              Venta de Herramientas y Maquinaria para la Industria Metalmecánica
            </p>

            {/* Buscador */}
            {/*<div className="w-full bg-white border border-blue-100 rounded-2xl flex shadow-xl shadow-blue-900/5">
              <input
                type="text"
                placeholder="Buscar SKU, Marca o Categoría..."
                className="flex-1 bg-transparent px-4 text-gray-700 outline-none placeholder-gray-400 font-medium py-4"
              />
              <button className="bg-blue-700 hover:bg-blue-800 text-white px-6 rounded-2xl font-bold transition-all flex items-center gap-2 shadow-md">
                <Search size={18} />
              </button>
            </div>*/}

            <div className="flex gap-8 pt-4 text-sm font-bold text-gray-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-blue-600" /> Soluciones
                Industriales
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-blue-600" /> Entrega
                Inmediata
              </div>
            </div>
          </div>

          <div className="relative h-200 w-full md:block hidden">
            <DistributionAnimation />
          </div>
        </div>
      </div>
    </section>
  );
}

function DistributionAnimation() {
  const [dimensions, setDimensions] = useState({ width: 600, height: 800 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };

    setTimeout(updateDimensions, 100);
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const centerX = dimensions.width / 2;
  const centerY = dimensions.height / 2;

  const getPath = (
    startX: number,
    startY: number,
    endX: number,
    endY: number,
  ) => {
    const midX = (startX + endX) / 2;
    return `M ${startX} ${startY} L ${midX} ${startY} L ${midX} ${endY} L ${endX} ${endY}`;
  };

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden backdrop-blur-sm"
    >
      <svg className="pointer-events-none absolute inset-0 h-full w-full">
        {companies.map((company) => (
          <ConnectionPath
            key={company.id}
            path={getPath(
              centerX,
              centerY,
              centerX + company.x,
              centerY + company.y,
            )}
          />
        ))}
      </svg>

      <div className="pointer-events-none absolute inset-0">
        {companies.map((company) => (
          <ConnectionTool
            key={company.id}
            path={getPath(
              centerX,
              centerY,
              centerX + company.x,
              centerY + company.y,
            )}
            icon={company.tool}
            delay={company.id * 0.5}
          />
        ))}
      </div>

      <div className="absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
        <div className="group relative">
          <div className="bg-blue-500/20 absolute -inset-4 animate-pulse rounded-3xl blur-xl" />
          <div className="border-blue-500/30 relative flex h-24 w-24 items-center justify-center rounded-3xl border bg-neutral-50 shadow-[0_0_30px_-5px_rgba(0,46,102,0.3)]">
            <div className="from-blue-500/10 absolute inset-0 rounded-3xl to-transparent" />
            <Package className="text-blue-600 h-10 w-10" />

            {/* Orbiting particles around hub */}
            <motion.div
              className="border-blue-500/30 absolute inset-0 rounded-3xl border border-dashed"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
          </div>
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
            <span className="text-blue-600 text-sm font-bold tracking-wider uppercase">
              DHISA
            </span>
          </div>
        </div>
      </div>

      {companies.map((company) => (
        <div
          key={company.id}
          className="absolute z-10"
          style={{
            left: centerX + company.x,
            top: centerY + company.y,
            transform: "translate(-50%, -50%)",
          }}
        >
          <CompanyNode icon={company.icon} label={company.label} />
        </div>
      ))}
    </div>
  );
}

function ConnectionPath({ path }: { path: string }) {
  return (
    <>
      <path
        d={path}
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="2"
        className="opacity-50"
      />

      <motion.path
        d={path}
        fill="none"
        stroke="url(#gradient-pulse-orig)"
        strokeWidth="2"
        strokeDasharray="0 1"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: [0, 0.3, 0],
          opacity: [0, 1, 1, 0],
          pathOffset: [0, 1, 1],
        }}
        transition={{
          duration: 3 + Math.random() * 2,
          repeat: Infinity,
          ease: "linear",
          repeatDelay: Math.random() * 2,
        }}
        style={{
          strokeDasharray: "100 1000",
        }}
      />

      <defs>
        <linearGradient id="gradient-pulse-orig" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#002e66" stopOpacity="0" />
          <stop offset="50%" stopColor="#0077c8" stopOpacity="1" />
          <stop offset="100%" stopColor="#002e66" stopOpacity="0" />
        </linearGradient>
      </defs>
    </>
  );
}

function ConnectionTool({
  path,
  icon: Icon,
  delay,
}: {
  path: string;
  icon: LucideIcon;
  delay: number;
}) {
  return (
    <motion.div
      style={{
        offsetPath: `path("${path}")`,
        offsetDistance: "0%",
        position: "absolute",
        top: 0,
        left: 0,
      }}
      initial={{ offsetDistance: "0%", opacity: 0 }}
      animate={{
        offsetDistance: ["0%", "100%"],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "linear",
        delay: delay,
        repeatDelay: 1,
      }}
    >
      <div className="border-blue-500 relative z-20 -mt-3 -ml-3 flex h-6 w-6 items-center justify-center rounded-full border bg-neutral-50 shadow-[0_0_15px_rgba(0,46,102,0.3)]">
        <Icon className="text-blue-600 h-3 w-3" />
      </div>
    </motion.div>
  );
}

function CompanyNode({
  icon: Icon,
  label,
}: {
  icon: LucideIcon;
  label: string;
}) {
  return (
    <div className="group flex flex-col items-center gap-2">
      <div className="group-hover:border-blue-500/50 relative flex h-16 w-16 items-center justify-center rounded-2xl border border-neutral-200 bg-white/80 backdrop-blur-sm transition-all duration-500 group-hover:shadow-lg group-hover:shadow-blue-100/50 group-hover:scale-105">
        <div className="absolute inset-0 rounded-2xl from-white/5 to-transparent" />
        <Icon className="group-hover:text-blue-600 h-6 w-6 text-neutral-400 transition-colors duration-500" />

        {/* Status Indicator */}
        <div className="border-neutral-100 absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full border-2 bg-white">
          <div className="bg-green-500 h-1.5 w-1.5 animate-pulse rounded-full" />
        </div>
      </div>
      <span className="group-hover:text-blue-800 text-xs font-bold tracking-wide text-neutral-500 transition-colors duration-500 uppercase bg-white/90 px-2 py-0.5 rounded shadow-sm border border-neutral-100">
        {label}
      </span>
    </div>
  );
}
