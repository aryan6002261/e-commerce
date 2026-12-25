"use client";

import Link from "next/link";
import { SafeImage } from "@/components/safe-image";
import { useStore, type CartProduct } from "@/components/store-provider";
import { formatPrecisePrice } from "@/lib/format";

export interface CatalogProduct extends CartProduct {
  category: string;
  description: string;
  compareAtPrice: number | null;
  badge: string | null;
  rating: number;
  reviewCount: number;
  featured: boolean;
}

export function ProductCard({ product }: { product: CatalogProduct }) {
  const { addToCart } = useStore();
  const unavailable = (product.stock ?? 0) < 1;

  return (
    <article className="group flex flex-col gap-4 rounded-[20px] bg-surface-low p-4 border border-outline-variant/45 hover:bg-surface-container hover:border-outline-variant/80 transition-all duration-200 hover:-translate-y-0.5 h-full">
      <Link
        href={`/products/${product.slug}`}
        aria-label={`View ${product.name}`}
        className="relative block aspect-square w-full overflow-hidden rounded-[12px] bg-surface-lowest"
      >
        <SafeImage
          src={product.imageUrl}
          alt={product.name}
          category={product.category}
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-col gap-1.5 flex-1 px-0.5">
        <div className="flex items-center justify-between gap-2 text-[12px] text-on-surface-variant">
          <span className="font-bold tracking-[0.04em] uppercase">{product.category}</span>
          <span
            className="font-mono tabular-nums"
            aria-label={`${(product.rating / 10).toFixed(1)} out of 5 stars`}
          >
            {(product.rating / 10).toFixed(1)} ★
          </span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="font-display text-[22px] font-semibold leading-tight text-on-surface group-hover:text-accent transition-colors duration-200"
        >
          {product.name}
        </Link>

        <p className="text-[13px] leading-relaxed text-on-surface-variant line-clamp-2">
          {product.badge ? `${product.badge} · ` : ""}
          {product.description}
        </p>
      </div>

      <div className="mt-auto pt-3 px-0.5 border-t border-outline-variant/35 flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-[14px] font-medium tabular-nums text-on-surface">
            {formatPrecisePrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="font-mono text-[12px] tabular-nums text-on-surface-variant line-through">
              {formatPrecisePrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        <button
          type="button"
          disabled={unavailable}
          onClick={() => addToCart(product, 1)}
          aria-label={
            unavailable
              ? `${product.name} is sold out`
              : `Add ${product.name} to your bag`
          }
          className="text-[13px] font-bold tracking-[0.015em] text-primary hover:text-accent disabled:text-on-surface-variant disabled:cursor-not-allowed transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {unavailable ? "Sold out" : "Add to Bag"}
        </button>
      </div>
    </article>
  );
}
