"use client";

import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { ReactNode } from "react";
import { SafeImage } from "@/components/safe-image";
import { formatPrecisePrice } from "@/lib/format";

export interface CartProduct {
  id: number;
  slug: string;
  name: string;
  price: number;
  imageUrl: string;
  stock?: number;
  category?: string;
}

export interface CartLine extends CartProduct {
  quantity: number;
}

interface StoreContextValue {
  cart: CartLine[];
  cartCount: number;
  subtotal: number;
  drawerOpen: boolean;
  addToCart: (product: CartProduct, quantity?: number) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeFromCart: (slug: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);
const CART_STORAGE_KEY = "morrow-shopping-bag";
const EMPTY_CART: CartLine[] = [];
let cartSnapshot: CartLine[] = EMPTY_CART;
let serializedCartSnapshot: string | null = null;
const cartListeners = new Set<() => void>();

function isCartLine(value: unknown): value is CartLine {
  if (!value || typeof value !== "object") return false;
  const line = value as Record<string, unknown>;
  return (
    typeof line.id === "number" &&
    typeof line.slug === "string" &&
    typeof line.name === "string" &&
    typeof line.price === "number" &&
    typeof line.imageUrl === "string" &&
    typeof line.quantity === "number"
  );
}

function parseCart(value: string | null): CartLine[] {
  if (!value) return EMPTY_CART;
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter(isCartLine) : EMPTY_CART;
  } catch {
    return EMPTY_CART;
  }
}

function getCartSnapshot() {
  if (typeof window === "undefined") return EMPTY_CART;
  try {
    const saved = window.localStorage.getItem(CART_STORAGE_KEY);
    if (saved !== serializedCartSnapshot) {
      serializedCartSnapshot = saved;
      cartSnapshot = parseCart(saved);
    }
  } catch {
    return cartSnapshot;
  }
  return cartSnapshot;
}

function getServerCartSnapshot() {
  return EMPTY_CART;
}

function notifyCartListeners() {
  cartListeners.forEach((listener) => listener());
}

function subscribeToCart(listener: () => void) {
  cartListeners.add(listener);
  if (typeof window !== "undefined") {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== null && event.key !== CART_STORAGE_KEY) return;
      serializedCartSnapshot = event.newValue;
      cartSnapshot = parseCart(event.newValue);
      notifyCartListeners();
    };
    window.addEventListener("storage", handleStorage);
    return () => {
      cartListeners.delete(listener);
      window.removeEventListener("storage", handleStorage);
    };
  }
  return () => cartListeners.delete(listener);
}

function updateCartSnapshot(updater: (current: CartLine[]) => CartLine[]) {
  const next = updater(getCartSnapshot());
  cartSnapshot = next;
  serializedCartSnapshot = JSON.stringify(next);
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, serializedCartSnapshot);
  } catch {
    // Keep the in-memory bag usable when browser storage is unavailable.
  }
  notifyCartListeners();
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside StoreProvider");
  return value;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const cart = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot,
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  const addToCart = useCallback((product: CartProduct, quantity = 1) => {
    updateCartSnapshot((current) => {
      const existing = current.find((line) => line.slug === product.slug);
      const limit = Math.max(1, product.stock ?? 99);
      if (existing) {
        return current.map((line) =>
          line.slug === product.slug
            ? { ...line, quantity: Math.min(limit, line.quantity + quantity) }
            : line,
        );
      }
      return [...current, { ...product, quantity: Math.min(limit, quantity) }];
    });
    setDrawerOpen(true);
  }, []);

  const updateQuantity = useCallback((slug: string, quantity: number) => {
    updateCartSnapshot((current) => {
      if (quantity < 1) return current.filter((line) => line.slug !== slug);
      return current.map((line) =>
        line.slug === slug
          ? { ...line, quantity: Math.min(Math.max(1, quantity), line.stock ?? 99) }
          : line,
      );
    });
  }, []);

  const removeFromCart = useCallback((slug: string) => {
    updateCartSnapshot((current) => current.filter((line) => line.slug !== slug));
  }, []);

  const clearCart = useCallback(() => updateCartSnapshot(() => EMPTY_CART), []);
  const openCart = useCallback(() => setDrawerOpen(true), []);
  const closeCart = useCallback(() => setDrawerOpen(false), []);
  const cartCount = cart.reduce((count, line) => count + line.quantity, 0);
  const subtotal = cart.reduce((sum, line) => sum + line.price * line.quantity, 0);

  const value = useMemo(
    () => ({
      cart,
      cartCount,
      subtotal,
      drawerOpen,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      openCart,
      closeCart,
    }),
    [
      cart,
      cartCount,
      subtotal,
      drawerOpen,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      openCart,
      closeCart,
    ],
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      <CartDrawer />
    </StoreContext.Provider>
  );
}

function CartDrawer() {
  const { cart, cartCount, subtotal, drawerOpen, closeCart, updateQuantity, removeFromCart } =
    useStore();
  const freeShippingTarget = 7500;
  const remaining = Math.max(0, freeShippingTarget - subtotal);

  useEffect(() => {
    if (!drawerOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [drawerOpen, closeCart]);

  return (
    <>
      <div
        aria-hidden={!drawerOpen}
        onClick={closeCart}
        className={`fixed inset-0 z-40 bg-inverse-surface/40 backdrop-blur-[2px] transition-opacity duration-200 ${
          drawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      <aside
        aria-label="Shopping bag"
        aria-hidden={!drawerOpen}
        className={`fixed top-0 right-0 z-50 w-full max-w-[460px] h-dvh bg-surface border-l border-outline-variant/50 shadow-2xl flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="px-7 py-6 border-b border-outline-variant/50 flex items-center justify-between">
          <div className="flex items-baseline gap-3">
            <h2 className="font-display text-[30px] font-medium leading-none text-on-surface">
              Your Bag
            </h2>
            <span className="font-mono text-[13px] tabular-nums text-on-surface-variant">
              ({cartCount})
            </span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
            className="w-10 h-10 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {cart.length > 0 && (
          <div className="px-7 py-4 border-b border-outline-variant/40 bg-surface-low">
            {remaining > 0 ? (
              <div className="flex flex-col gap-2.5">
                <p className="text-[13px] text-on-surface-variant">
                  Add{" "}
                  <span className="font-mono font-medium tabular-nums text-on-surface">
                    {formatPrecisePrice(remaining)}
                  </span>{" "}
                  more for complimentary shipping.
                </p>
                <div className="h-1 w-full rounded-full bg-outline-variant/40 overflow-hidden">
                  <div
                    className="h-full bg-accent rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min(100, (subtotal / freeShippingTarget) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            ) : (
              <p className="text-[13px] font-bold text-sage">
                Complimentary shipping unlocked on this order.
              </p>
            )}
          </div>
        )}

        {cart.length === 0 ? (
          <div className="flex-1 px-7 py-16 flex flex-col items-center justify-center text-center gap-4">
            <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
              <ShoppingBag className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <h3 className="font-display text-[28px] font-medium text-on-surface">
              Your bag is empty
            </h3>
            <p className="text-[14px] text-on-surface-variant max-w-xs leading-relaxed">
              Explore our curated stoneware, flax linen, and lighting pieces to begin.
            </p>
            <Link
              href="/#catalog"
              onClick={closeCart}
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-7 py-3 text-[14px] font-bold hover:bg-primary-container transition-colors"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-7 divide-y divide-outline-variant/40">
              {cart.map((line) => (
                <article className="py-5 flex gap-4" key={line.slug}>
                  <Link
                    href={`/products/${line.slug}`}
                    onClick={closeCart}
                    className="w-20 h-24 rounded-xl overflow-hidden bg-surface-container shrink-0"
                  >
                    <SafeImage
                      src={line.imageUrl}
                      alt={line.name}
                      category={line.category}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <Link
                          href={`/products/${line.slug}`}
                          onClick={closeCart}
                          className="font-display text-[19px] font-medium leading-tight text-on-surface hover:text-accent transition-colors"
                        >
                          {line.name}
                        </Link>
                        <span className="font-mono text-[13px] tabular-nums text-on-surface shrink-0">
                          {formatPrecisePrice(line.price * line.quantity)}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[12px] tabular-nums text-on-surface-variant">
                        {formatPrecisePrice(line.price)} each
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div
                        className="inline-flex items-center rounded-full border border-outline-variant/70 bg-surface-lowest"
                        aria-label={`Quantity for ${line.name}`}
                      >
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.slug, line.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-8 h-8 inline-flex items-center justify-center text-on-surface hover:text-accent transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                        </button>
                        <span className="w-6 text-center font-mono text-[12px] tabular-nums text-on-surface">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.slug, line.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-8 h-8 inline-flex items-center justify-center text-on-surface hover:text-accent transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(line.slug)}
                        className="text-[12px] font-bold text-on-surface-variant underline underline-offset-4 hover:text-accent transition-colors cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="px-7 py-6 border-t border-outline-variant/50 bg-surface-low flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-bold text-on-surface">Subtotal</span>
                <span className="font-mono text-[16px] font-medium tabular-nums text-on-surface">
                  {formatPrecisePrice(subtotal)}
                </span>
              </div>
              <p className="text-[12px] text-on-surface-variant">
                Shipping and estimated taxes are calculated at checkout.
              </p>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary py-3.5 px-6 text-[14px] font-bold hover:bg-primary-container transition-colors"
              >
                <span>Continue to Checkout</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={closeCart}
                className="py-1.5 text-[13px] font-bold text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                Continue browsing
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
