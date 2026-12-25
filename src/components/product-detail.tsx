"use client";

import Link from "next/link";
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  RotateCcw,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { ProductCard, type CatalogProduct } from "@/components/product-card";
import { SafeImage } from "@/components/safe-image";
import { useStore } from "@/components/store-provider";
import { formatPrecisePrice } from "@/lib/format";

export function ProductDetail({
  product,
  recommendations,
}: {
  product: CatalogProduct;
  recommendations: CatalogProduct[];
}) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useStore();
  const stock = product.stock ?? 0;

  return (
    <main className="flex-1">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 pt-8 pb-20 flex flex-col gap-16">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[13px] text-on-surface-variant"
        >
          <Link href="/" className="hover:text-on-surface transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/#catalog" className="hover:text-on-surface transition-colors">
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-on-surface truncate">{product.name}</span>
        </nav>

        {/* Contiguous PDP Layout */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-[24px] bg-surface-container aspect-[4/5] sm:aspect-square lg:aspect-[4/4.2]">
              <SafeImage
                src={product.imageUrl}
                alt={product.name}
                category={product.category}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] text-accent">
                <span>{product.category}</span>
                {product.badge && (
                  <>
                    <span aria-hidden="true" className="text-outline-variant">
                      ·
                    </span>
                    <span className="text-on-surface-variant">{product.badge}</span>
                  </>
                )}
              </div>

              <h1 className="font-display text-[44px] md:text-[54px] font-medium leading-[1.02] text-on-surface text-balance">
                {product.name}
              </h1>

              <div className="flex items-center gap-3 text-[13px] text-on-surface-variant">
                <span className="font-mono tabular-nums text-on-surface font-medium">
                  {(product.rating / 10).toFixed(1)} ★
                </span>
                <span aria-hidden="true">·</span>
                <a
                  href="#related"
                  className="hover:text-on-surface transition-colors underline underline-offset-4"
                >
                  {product.reviewCount} reviews
                </a>
              </div>

              <div className="pt-2 flex items-baseline gap-3">
                <span className="font-mono text-[24px] font-medium tabular-nums text-on-surface">
                  {formatPrecisePrice(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="font-mono text-[16px] tabular-nums text-on-surface-variant line-through">
                    {formatPrecisePrice(product.compareAtPrice)}
                  </span>
                )}
              </div>
            </div>

            <p className="text-[16px] leading-[1.7] text-on-surface-variant">
              {product.description}
            </p>

            {/* Quantity & Primary CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <div
                className="inline-flex items-center justify-between rounded-full border border-outline-variant bg-surface-lowest px-2 h-12 sm:w-32 shrink-0"
                aria-label="Choose quantity"
              >
                <button
                  type="button"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 rounded-full inline-flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <span className="font-mono text-[14px] tabular-nums text-on-surface">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) => Math.min(stock || 1, current + 1))
                  }
                  aria-label="Increase quantity"
                  className="w-8 h-8 rounded-full inline-flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                disabled={stock < 1}
                onClick={() => {
                  addToCart(product, quantity);
                  setAdded(true);
                  window.setTimeout(() => setAdded(false), 2200);
                }}
                className="flex-1 h-12 inline-flex items-center justify-center gap-2.5 rounded-full bg-primary text-on-primary px-8 text-[14px] font-bold hover:bg-primary-container disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {stock < 1 ? (
                  "Currently Unavailable"
                ) : added ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <span>Add to Bag</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </>
                )}
              </button>
            </div>

            <p
              className={`text-[13px] ${
                stock < 5 ? "text-accent font-bold" : "text-on-surface-variant"
              }`}
            >
              {stock < 1
                ? "Out of stock right now"
                : stock < 5
                  ? `Only ${stock} remaining in the current batch.`
                  : "In stock · dispatches from Portland in 2–3 business days."}
            </p>

            {/* Quiet Perks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-outline-variant/50">
              <div className="flex items-start gap-3">
                <Truck
                  className="w-5 h-5 text-accent shrink-0 mt-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="text-[13px] leading-snug text-on-surface-variant">
                  <strong className="block text-on-surface font-bold">
                    Complimentary Shipping
                  </strong>
                  On all orders over $75
                </div>
              </div>
              <div className="flex items-start gap-3">
                <RotateCcw
                  className="w-5 h-5 text-accent shrink-0 mt-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="text-[13px] leading-snug text-on-surface-variant">
                  <strong className="block text-on-surface font-bold">
                    30-Day Home Trial
                  </strong>
                  Simple, no-questions returns
                </div>
              </div>
            </div>

            {/* Expandable Details */}
            <div className="divide-y divide-outline-variant/45">
              <details className="group py-4" open>
                <summary className="flex items-center justify-between text-[14px] font-bold text-on-surface cursor-pointer list-none">
                  <span>About this piece</span>
                  <Plus
                    className="w-4 h-4 text-on-surface-variant transition-transform group-open:rotate-45"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-[14px] leading-relaxed text-on-surface-variant">
                  {product.description} We partner with a small circle of
                  independent ateliers and select pieces designed to age with
                  character inside real homes.
                </p>
              </details>

              <details className="group py-4">
                <summary className="flex items-center justify-between text-[14px] font-bold text-on-surface cursor-pointer list-none">
                  <span>Shipping &amp; returns</span>
                  <Plus
                    className="w-4 h-4 text-on-surface-variant transition-transform group-open:rotate-45"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-[14px] leading-relaxed text-on-surface-variant">
                  Orders are packed carefully and leave our Portland studio
                  within 2–3 business days. Standard shipping is complimentary
                  over $75, or a flat $6.50 under $75. Return anything within 30
                  days if it does not feel quite right.
                </p>
              </details>

              <details className="group py-4">
                <summary className="flex items-center justify-between text-[14px] font-bold text-on-surface cursor-pointer list-none">
                  <span>Materials &amp; care</span>
                  <Plus
                    className="w-4 h-4 text-on-surface-variant transition-transform group-open:rotate-45"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-[14px] leading-relaxed text-on-surface-variant">
                  Made using natural, responsibly sourced finishes. Subtle
                  variations in glaze, grain, or weave reflect the handmade
                  character of each small-batch run.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* Related Objects */}
        <section id="related" className="pt-8 border-t border-outline-variant/50 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                More from the Edit
              </span>
              <h2 className="mt-1 font-display text-[36px] md:text-[42px] font-medium leading-tight text-on-surface">
                Paired With
              </h2>
            </div>
            <Link
              href="/#catalog"
              className="inline-flex items-center gap-2 text-[14px] font-bold text-on-surface border-b border-primary pb-1 hover:text-accent hover:border-accent transition-colors w-fit"
            >
              <span>View All Objects</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {recommendations.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
