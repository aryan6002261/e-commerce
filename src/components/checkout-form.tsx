"use client";

import Link from "next/link";
import { ArrowRight, Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { SafeImage } from "@/components/safe-image";
import { useStore } from "@/components/store-provider";
import { formatPrecisePrice } from "@/lib/format";

interface CustomerDetails {
  name: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

interface PlacedOrder {
  orderNumber: string;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

const initialCustomer: CustomerDetails = {
  name: "",
  email: "",
  address: "",
  city: "",
  postalCode: "",
  country: "United States",
};

const inputClass =
  "w-full rounded-xl bg-surface-lowest border border-outline-variant/80 px-4 py-3 text-[14px] text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary outline-none transition-colors";

export function CheckoutForm() {
  const { cart, subtotal, clearCart, updateQuantity, removeFromCart } =
    useStore();
  const [customer, setCustomer] = useState(initialCustomer);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState<PlacedOrder | null>(null);
  const shipping = subtotal >= 7500 ? 0 : 650;
  const tax = Math.round(subtotal * 0.08);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then((data: { user?: { name: string; email: string } | null }) => {
        if (active && data.user) {
          setCustomer((current) => ({
            ...current,
            name: data.user?.name ?? current.name,
            email: data.user?.email ?? current.email,
          }));
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  async function placeOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPlacingOrder(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((line) => ({
            productId: line.id,
            quantity: line.quantity,
          })),
          customer,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(
          typeof data.error === "string"
            ? data.error
            : "We couldn’t place your order just now. Please try again.",
        );
        return;
      }
      setOrder(data.order as PlacedOrder);
      clearCart();
    } catch {
      setError(
        "We couldn’t reach the shop just now. Check your connection and try once more.",
      );
    } finally {
      setPlacingOrder(false);
    }
  }

  if (order) {
    return (
      <main className="flex-1 flex items-center justify-center px-5 py-20">
        <div className="w-full max-w-lg rounded-[28px] bg-surface-low border border-outline-variant/55 p-8 sm:p-12 text-center flex flex-col items-center gap-5">
          <div className="w-12 h-12 rounded-full bg-sage/15 text-sage flex items-center justify-center">
            <Check className="w-6 h-6" strokeWidth={2} aria-hidden="true" />
          </div>
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
            Order Confirmed
          </span>
          <h1 className="font-display text-[44px] font-medium leading-[1.05] text-on-surface">
            Thank you, {customer.name.split(" ")[0] || "friend"}.
          </h1>
          <p className="text-[15px] leading-relaxed text-on-surface-variant">
            We have received your order and are preparing it at our Portland
            studio.
          </p>

          <div className="w-full rounded-2xl bg-surface-lowest border border-outline-variant/45 p-5 flex flex-col gap-3 text-left">
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-on-surface-variant">Order number</span>
              <span className="font-mono font-medium text-on-surface">
                {order.orderNumber}
              </span>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-outline-variant/40 text-[15px] font-bold text-on-surface">
              <span>Order total</span>
              <span className="font-mono font-medium tabular-nums">
                {formatPrecisePrice(order.total)}
              </span>
            </div>
          </div>

          <Link
            href="/"
            className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-8 py-3.5 text-[14px] font-bold hover:bg-primary-container transition-colors"
          >
            <span>Return to Collection</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
          <Link
            href="/account"
            className="text-[13px] font-bold text-on-surface-variant underline underline-offset-4 hover:text-on-surface transition-colors"
          >
            View order history in your account
          </Link>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="flex-1 flex items-center justify-center px-5 py-20">
        <div className="w-full max-w-lg rounded-[28px] bg-surface-low border border-outline-variant/55 p-10 text-center flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center">
            <ShoppingBag className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <h1 className="font-display text-[40px] font-medium leading-tight text-on-surface">
            Your bag is empty
          </h1>
          <p className="text-[15px] text-on-surface-variant max-w-sm leading-relaxed">
            Add a few objects to your bag before proceeding to checkout.
          </p>
          <Link
            href="/#catalog"
            className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-8 py-3.5 text-[14px] font-bold hover:bg-primary-container transition-colors"
          >
            <span>Explore Collection</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 pt-10 pb-20 flex flex-col gap-10">
        <div className="flex flex-col gap-2">
          <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-accent">
            Checkout
          </span>
          <h1 className="font-display text-[46px] md:text-[56px] font-medium leading-none text-on-surface">
            Complete Your Order
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <form
            onSubmit={placeOrder}
            className="lg:col-span-7 rounded-[24px] bg-surface-low border border-outline-variant/50 p-6 sm:p-10 flex flex-col gap-8"
          >
            <section className="flex flex-col gap-5">
              <div className="flex items-baseline gap-3 pb-3 border-b border-outline-variant/45">
                <span className="font-mono text-[13px] text-accent">01</span>
                <h2 className="font-display text-[28px] font-medium text-on-surface">
                  Delivery Details
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="sm:col-span-2 flex flex-col gap-1.5 text-[13px] font-bold text-on-surface">
                  <span>Full name</span>
                  <input
                    autoComplete="name"
                    required
                    maxLength={160}
                    value={customer.name}
                    onChange={(event) =>
                      setCustomer({ ...customer, name: event.target.value })
                    }
                    placeholder="The name on your door"
                    className={inputClass}
                  />
                </label>

                <label className="sm:col-span-2 flex flex-col gap-1.5 text-[13px] font-bold text-on-surface">
                  <span>Email address</span>
                  <input
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={255}
                    value={customer.email}
                    onChange={(event) =>
                      setCustomer({ ...customer, email: event.target.value })
                    }
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </label>

                <label className="sm:col-span-2 flex flex-col gap-1.5 text-[13px] font-bold text-on-surface">
                  <span>Street address</span>
                  <input
                    autoComplete="street-address"
                    required
                    maxLength={255}
                    value={customer.address}
                    onChange={(event) =>
                      setCustomer({ ...customer, address: event.target.value })
                    }
                    placeholder="House number and street"
                    className={inputClass}
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-[13px] font-bold text-on-surface">
                  <span>City</span>
                  <input
                    autoComplete="address-level2"
                    required
                    maxLength={120}
                    value={customer.city}
                    onChange={(event) =>
                      setCustomer({ ...customer, city: event.target.value })
                    }
                    placeholder="City"
                    className={inputClass}
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-[13px] font-bold text-on-surface">
                  <span>ZIP / postal code</span>
                  <input
                    autoComplete="postal-code"
                    required
                    maxLength={32}
                    value={customer.postalCode}
                    onChange={(event) =>
                      setCustomer({
                        ...customer,
                        postalCode: event.target.value,
                      })
                    }
                    placeholder="Postal code"
                    className={inputClass}
                  />
                </label>

                <label className="sm:col-span-2 flex flex-col gap-1.5 text-[13px] font-bold text-on-surface">
                  <span>Country</span>
                  <select
                    autoComplete="country-name"
                    required
                    value={customer.country}
                    onChange={(event) =>
                      setCustomer({ ...customer, country: event.target.value })
                    }
                    className={inputClass}
                  >
                    <option>United States</option>
                    <option>Canada</option>
                    <option>United Kingdom</option>
                    <option>Australia</option>
                    <option>New Zealand</option>
                    <option>Iceland</option>
                    <option>Other</option>
                  </select>
                </label>
              </div>
            </section>

            <section className="flex flex-col gap-4">
              <div className="flex items-baseline gap-3 pb-3 border-b border-outline-variant/45">
                <span className="font-mono text-[13px] text-accent">02</span>
                <h2 className="font-display text-[28px] font-medium text-on-surface">
                  Payment Method
                </h2>
              </div>

              <div className="rounded-2xl bg-surface-lowest border border-outline-variant/65 p-5 flex items-start justify-between gap-4">
                <div>
                  <strong className="block text-[14px] font-bold text-on-surface">
                    Pay on delivery
                  </strong>
                  <p className="mt-1 text-[13px] text-on-surface-variant">
                    No card details are required for this demo checkout.
                  </p>
                </div>
                <span className="w-5 h-5 rounded-full border-[5px] border-primary shrink-0 mt-0.5" aria-hidden="true" />
              </div>
            </section>

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-[#FFDAD6] text-[#93000A] px-4 py-3 text-[13px] font-bold"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={placingOrder}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary py-4 px-8 text-[14px] font-bold hover:bg-primary-container disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {placingOrder ? (
                "Placing order..."
              ) : (
                <>
                  <span>Place Order</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          <aside className="lg:col-span-5 lg:sticky lg:top-28 rounded-[24px] bg-surface-low border border-outline-variant/50 p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex items-baseline justify-between pb-4 border-b border-outline-variant/45">
              <h2 className="font-display text-[28px] font-medium text-on-surface">
                Order Summary
              </h2>
              <Link
                href="/#catalog"
                className="text-[13px] font-bold text-on-surface-variant underline underline-offset-4 hover:text-on-surface transition-colors"
              >
                Edit bag
              </Link>
            </div>

            <div className="divide-y divide-outline-variant/40">
              {cart.map((line) => (
                <article className="py-4 flex gap-4 items-start" key={line.slug}>
                  <Link
                    href={`/products/${line.slug}`}
                    className="w-16 h-20 rounded-xl overflow-hidden bg-surface-lowest shrink-0"
                  >
                    <SafeImage
                      src={line.imageUrl}
                      alt={line.name}
                      category={line.category}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${line.slug}`}
                      className="font-display text-[18px] font-medium text-on-surface hover:text-accent transition-colors block truncate"
                    >
                      {line.name}
                    </Link>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="inline-flex items-center rounded-full border border-outline-variant/70 bg-surface-lowest">
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.slug, line.quantity - 1)}
                          aria-label={`Remove one ${line.name}`}
                          className="w-7 h-7 inline-flex items-center justify-center text-on-surface hover:text-accent cursor-pointer"
                        >
                          <Minus className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                        </button>
                        <span className="w-5 text-center font-mono text-[12px] tabular-nums">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.slug, line.quantity + 1)}
                          aria-label={`Add one ${line.name}`}
                          className="w-7 h-7 inline-flex items-center justify-center text-on-surface hover:text-accent cursor-pointer"
                        >
                          <Plus className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(line.slug)}
                        className="text-[12px] font-bold text-on-surface-variant underline underline-offset-4 hover:text-accent cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <span className="font-mono text-[13px] tabular-nums text-on-surface shrink-0">
                    {formatPrecisePrice(line.price * line.quantity)}
                  </span>
                </article>
              ))}
            </div>

            <div className="pt-4 border-t border-outline-variant/45 flex flex-col gap-2.5 text-[14px]">
              <div className="flex justify-between text-on-surface-variant">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums text-on-surface">
                  {formatPrecisePrice(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Shipping</span>
                <span className="font-mono tabular-nums text-on-surface">
                  {shipping === 0 ? "Complimentary" : formatPrecisePrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Estimated tax</span>
                <span className="font-mono tabular-nums text-on-surface">
                  {formatPrecisePrice(tax)}
                </span>
              </div>
              <div className="pt-3 mt-1 border-t border-outline-variant/45 flex justify-between text-[16px] font-bold text-on-surface">
                <span>Total</span>
                <span className="font-mono font-medium tabular-nums">
                  {formatPrecisePrice(subtotal + shipping + tax)}
                </span>
              </div>
            </div>

            <p className="text-[13px] text-on-surface-variant">
              {shipping === 0
                ? "Complimentary shipping is applied to this order."
                : `Add ${formatPrecisePrice(7500 - subtotal)} more for complimentary shipping.`}
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
