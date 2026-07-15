"use client";

import { Search } from "lucide-react";
import { CATEGORIES, type ProductCategory } from "@/lib/products";

type ProductFiltersProps = {
  query: string;
  category: ProductCategory | null;
  onQueryChange: (query: string) => void;
  onCategoryChange: (category: ProductCategory | null) => void;
  resultCount: number;
};

export function ProductFilters({
  query,
  category,
  onQueryChange,
  onCategoryChange,
  resultCount,
}: ProductFiltersProps) {
  return (
    <div className="space-y-6">
      <div className="relative">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Buscar por nombre, marca o SKU…"
          className="w-full pl-10 pr-4 py-3 text-sm border border-slate-200 rounded-sm bg-white focus:outline-none focus:border-dhisa-primary focus:ring-1 focus:ring-dhisa-primary"
        />
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
          Categorías
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onCategoryChange(null)}
            className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wide rounded-sm border transition-colors ${
              category === null
                ? "bg-dhisa-dark text-white border-dhisa-dark"
                : "bg-white text-slate-600 border-slate-200 hover:border-dhisa-primary hover:text-dhisa-primary"
            }`}
          >
            Todas
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onCategoryChange(cat.id)}
              className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wide rounded-sm border transition-colors ${
                category === cat.id
                  ? "bg-dhisa-dark text-white border-dhisa-dark"
                  : "bg-white text-slate-600 border-slate-200 hover:border-dhisa-primary hover:text-dhisa-primary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-slate-500">
        {resultCount} producto{resultCount === 1 ? "" : "s"}
      </p>
    </div>
  );
}
