"use client";

import Link from "next/link";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/components/store-provider";

const navItems = [
  { href: "/#catalog", label: "Shop" },
  { href: "/#categories", label: "Collections" },
  { href: "/#story", label: "Our Story" },
  { href: "/#newsletter", label: "Journal" },
  { href: "/account", label: "Account" },
];

export function SiteHeader() {
  const { cartCount, openCart } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-outline-variant/45">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <Link
          href="/"
          className="font-display text-[28px] md:text-[31px] font-medium tracking-[-0.02em] text-on-surface whitespace-nowrap shrink-0 hover:text-accent transition-colors duration-200"
        >
          Morrow &amp; Co.
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[14px] font-bold tracking-[0.015em] text-on-surface-variant hover:text-on-surface transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Zone 3: Primary Bag action + mobile toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open shopping bag with ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
            className="inline-flex items-center gap-2.5 h-10 px-4 rounded-full bg-primary text-on-primary text-[13px] font-bold tracking-[0.02em] hover:bg-primary-container transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Bag</span>
            <span className="font-mono text-[12px] font-medium tabular-nums text-on-primary-container">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant/70 text-on-surface hover:bg-surface-container transition-colors duration-200 cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-outline-variant/45 bg-surface px-5 py-4 flex flex-col gap-1"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-[15px] font-bold text-on-surface border-b border-outline-variant/30 last:border-b-0 hover:text-accent transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
