import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import {
  formatPrice,
  getAvailabilityLabel,
  getCategoryLabel,
  getProductBySlug,
  products,
} from "@/lib/products";
import { AddToCartButton } from "@/components/shop/add-to-cart-button";
import { FavoriteButton } from "@/components/shop/favorite-button";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Producto | DHISA" };
  return {
    title: `${product.name} | DHISA`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <div className="pt-28 pb-20 min-h-screen bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <Link
          href={`/tienda?categoria=${product.category}`}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-400 hover:text-dhisa-primary mb-8 transition-colors"
        >
          <ArrowLeft size={14} /> Volver al catálogo
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div className="relative aspect-square bg-slate-50 border border-slate-100 rounded-sm overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-dhisa-primary mb-2">
                {product.brand} · {getCategoryLabel(product.category)}
              </p>
              <h1 className="text-2xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                {product.name}
              </h1>
              <p className="text-sm text-slate-400 font-mono mt-2">
                SKU: {product.sku}
              </p>
            </div>

            <div className="flex items-baseline gap-4">
              <p className="text-3xl font-bold text-slate-900">
                {formatPrice(product.price)}
              </p>
              <p
                className={`text-sm font-medium ${
                  product.availability === "in_stock"
                    ? "text-green-600"
                    : product.availability === "preorder"
                      ? "text-amber-600"
                      : "text-red-500"
                }`}
              >
                {getAvailabilityLabel(product.availability)}
              </p>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed">
              {product.description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <AddToCartButton
                productId={product.id}
                availability={product.availability}
              />
              <FavoriteButton
                productId={product.id}
                productName={product.name}
              />
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h2 className="text-sm font-bold uppercase tracking-wide text-slate-800 mb-4">
                Especificaciones técnicas
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div
                    key={key}
                    className="border border-slate-100 bg-slate-50 px-4 py-3 rounded-sm"
                  >
                    <dt className="text-[11px] font-bold uppercase text-slate-400 mb-0.5">
                      {key}
                    </dt>
                    <dd className="text-sm font-medium text-slate-800">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
