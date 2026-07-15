import type { ReactNode } from "react";

export function ShopPageShell({
  title,
  subtitle,
  children,
  eyebrow = "Tienda DHISA",
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  eyebrow?: string;
}) {
  return (
    <div className="pt-28 pb-20 min-h-screen bg-white relative">
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f8fafc_1px,transparent_1px),linear-gradient(to_bottom,#f8fafc_1px,transparent_1px)] bg-size-[60px_60px]" />
      </div>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="mb-12 border-b border-slate-100 pb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
            {eyebrow}
          </p>
          <h1 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 text-slate-500 text-sm md:text-base max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        {children}
      </div>
    </div>
  );
}
