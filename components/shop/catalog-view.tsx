"use client";

import { useMemo, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CATEGORIES,
  searchProducts,
  type ProductCategory,
} from "@/lib/products";
import { ProductCard } from "./product-card";
import { ProductFilters } from "./product-filters";

function isCategory(value: string | null): value is ProductCategory {
  return CATEGORIES.some((c) => c.id === value);
}

export function CatalogView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("categoria");
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<ProductCategory | null>(
    isCategory(initialCategory) ? initialCategory : null,
  );

  useEffect(() => {
    const params = new URLSearchParams();
    if (category) params.set("categoria", category);
    if (query.trim()) params.set("q", query.trim());
    const qs = params.toString();
    router.replace(qs ? `/tienda?${qs}` : "/tienda", { scroll: false });
  }, [category, query, router]);

  const results = useMemo(
    () => searchProducts(query, category),
    [query, category],
  );

  return (
    <div className="space-y-10">
      <ProductFilters
        query={query}
        category={category}
        onQueryChange={setQuery}
        onCategoryChange={setCategory}
        resultCount={results.length}
      />

      {results.length === 0 ? (
        <div className="py-20 text-center border border-dashed border-slate-200 rounded-sm">
          <p className="text-slate-600 font-medium">
            No se encontraron productos con esos criterios.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory(null);
            }}
            className="mt-4 text-sm font-bold text-dhisa-primary hover:underline"
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
