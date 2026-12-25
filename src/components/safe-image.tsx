"use client";

import { useState } from "react";

const CATEGORY_FALLBACKS: Record<string, string> = {
  Objects: "/images/category-ceramics.jpg",
  Ceramics: "/images/category-ceramics.jpg",
  Textiles: "/images/category-textiles.jpg",
  Kitchen: "/images/category-tableware.jpg",
  Tableware: "/images/category-tableware.jpg",
  Lighting: "/images/category-lighting.jpg",
  Fragrance: "/images/story-interior.jpg",
  Furniture: "/images/hero-living.jpg",
};

export function getCategoryFallbackImage(category?: string): string {
  if (!category) return "/images/category-ceramics.jpg";
  return CATEGORY_FALLBACKS[category] ?? "/images/category-ceramics.jpg";
}

interface SafeImageProps {
  src: string;
  alt: string;
  category?: string;
  fallbackSrc?: string;
  className?: string;
  loading?: "lazy" | "eager";
}

export function SafeImage({
  src,
  alt,
  category,
  fallbackSrc,
  className,
  loading = "lazy",
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const resolvedFallback = fallbackSrc ?? getCategoryFallbackImage(category);
  const activeSrc = failed || !src ? resolvedFallback : src;

  return (
    <img
      src={activeSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => {
        if (!failed && activeSrc !== resolvedFallback) {
          setFailed(true);
        }
      }}
    />
  );
}
