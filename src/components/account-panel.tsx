"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { SafeImage } from "@/components/safe-image";
import { formatPrecisePrice } from "@/lib/format";

type StoreUser = { id: number; name: string; email: string };
type OrderItem = {
  productName: string;
  productImageUrl: string;
  unitPrice: number;
  quantity: number;
};
type StoreOrder = {
  id: number;
  orderNumber: string;
  status: string;
  createdAt: string;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  items: OrderItem[];
};

const inputClass =
  "w-full rounded-xl bg-surface-lowest border border-outline-variant/80 px-4 py-3 text-[14px] text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary outline-none transition-colors";

export function AccountPanel() {
  const [user, setUser] = useState<StoreUser | null>(null);
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then((data: { user: StoreUser | null }) => {
        if (active) {
          setUser(data.user);
          setName(data.user?.name ?? "");
          setEmail(data.user?.email ?? "");
        }
      })
      .catch(() => {
        if (active)
          setMessage("We couldn’t check your account just now. Please try again.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!user) return;
    let active = true;
    fetch("/api/orders")
      .then((response) => (response.ok ? response.json() : { orders: [] }))
      .then((data: { orders?: StoreOrder[] }) => {
        if (active) setOrders(data.orders ?? []);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [user]);

  async function submitAccount(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setNotice("");
    setBusy(true);
    try {
      const response = await fetch(
        `/api/auth/${mode === "register" ? "register" : "login"}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        },
      );
      const data = await response.json();
      if (!response.ok) {
        setMessage(
          typeof data.error === "string"
            ? data.error
            : "We couldn’t complete that just now. Please try again.",
        );
        return;
      }
      setUser(data.user as StoreUser);
      setName("");
      setPassword("");
      setNotice(
        mode === "register"
          ? "Your account is created. Welcome to Morrow & Co."
          : "You are signed in.",
      );
    } catch {
      setMessage(
        "We couldn’t reach the shop just now. Check your connection and try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setOrders([]);
    setNotice("You have been signed out.");
  }

  if (loading) {
    return (
      <main className="flex-1 flex items-center justify-center px-5 py-24">
        <p className="text-[14px] text-on-surface-variant">Loading your account...</p>
      </main>
    );
  }

  if (user) {
    return (
      <main className="flex-1">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 pt-10 pb-20 flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-accent">
              Account
            </span>
            <h1 className="font-display text-[46px] md:text-[56px] font-medium leading-none text-on-surface">
              Welcome back, {user.name.split(" ")[0]}
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <section className="lg:col-span-4 rounded-[24px] bg-surface-low border border-outline-variant/50 p-7 flex flex-col gap-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-on-surface-variant">
                Signed in as
              </span>
              <div>
                <h2 className="font-display text-[30px] font-medium leading-tight text-on-surface">
                  {user.name}
                </h2>
                <p className="mt-1 text-[14px] text-on-surface-variant">
                  {user.email}
                </p>
              </div>
              <div className="pt-4 mt-2 border-t border-outline-variant/45 flex items-center justify-between text-[13px]">
                <span className="text-on-surface-variant">
                  Member since {new Date().getFullYear()}
                </span>
                <button
                  type="button"
                  onClick={signOut}
                  className="font-bold text-primary underline underline-offset-4 hover:text-accent transition-colors cursor-pointer"
                >
                  Sign out
                </button>
              </div>
            </section>

            <section className="lg:col-span-8 rounded-[24px] bg-surface-low border border-outline-variant/50 p-7 sm:p-9 flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-outline-variant/45">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
                    Order History
                  </span>
                  <h2 className="font-display text-[32px] font-medium text-on-surface">
                    Your Orders
                  </h2>
                </div>
                <Link
                  href="/#catalog"
                  className="inline-flex items-center gap-2 text-[13px] font-bold text-on-surface underline underline-offset-4 hover:text-accent transition-colors"
                >
                  <span>Browse Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>

              {orders.length === 0 ? (
                <div className="py-12 text-center flex flex-col items-center gap-3">
                  <h3 className="font-display text-[28px] font-medium text-on-surface">
                    No orders yet
                  </h3>
                  <p className="text-[14px] text-on-surface-variant max-w-sm">
                    When you place an order, its receipt and delivery details
                    will appear here.
                  </p>
                  <Link
                    href="/#catalog"
                    className="mt-2 rounded-full bg-primary text-on-primary px-6 py-2.5 text-[13px] font-bold hover:bg-primary-container transition-colors"
                  >
                    Explore Collection
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  {orders.map((order) => (
                    <article
                      key={order.id}
                      className="rounded-2xl bg-surface-lowest border border-outline-variant/45 p-5 flex flex-col gap-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-outline-variant/35 text-[13px]">
                        <div>
                          <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-on-surface-variant">
                            Order
                          </span>
                          <strong className="font-mono font-medium text-on-surface">
                            {order.orderNumber}
                          </strong>
                        </div>
                        <div>
                          <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-on-surface-variant">
                            Placed
                          </span>
                          <span className="text-on-surface">
                            {new Date(order.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              },
                            )}
                          </span>
                        </div>
                        <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-sage">
                          {order.status}
                        </span>
                      </div>

                      <div className="flex flex-col gap-3">
                        {order.items.map((item, index) => (
                          <div
                            key={`${order.id}-${index}`}
                            className="flex items-center justify-between gap-4 text-[14px]"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <SafeImage
                                src={item.productImageUrl}
                                alt={item.productName}
                                className="w-11 h-11 rounded-lg object-cover bg-surface-container shrink-0"
                              />
                              <span className="text-on-surface truncate">
                                {item.productName}{" "}
                                <span className="font-mono text-[12px] text-on-surface-variant">
                                  × {item.quantity}
                                </span>
                              </span>
                            </div>
                            <span className="font-mono text-[13px] tabular-nums text-on-surface shrink-0">
                              {formatPrecisePrice(item.unitPrice * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-outline-variant/35 flex items-center justify-between text-[14px] font-bold text-on-surface">
                        <span>Total</span>
                        <span className="font-mono font-medium tabular-nums">
                          {formatPrecisePrice(order.total)}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>

          {notice && (
            <p role="status" className="text-[14px] font-bold text-sage">
              {notice}
            </p>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 flex items-center justify-center px-5 py-16 md:py-24">
      <div className="w-full max-w-md flex flex-col gap-8">
        <div className="text-center flex flex-col gap-2">
          <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-accent">
            Account
          </span>
          <h1 className="font-display text-[46px] font-medium leading-none text-on-surface">
            Your Place at Morrow
          </h1>
          <p className="text-[15px] text-on-surface-variant">
            Save your delivery details and keep track of past orders.
          </p>
        </div>

        <div className="rounded-[24px] bg-surface-low border border-outline-variant/55 p-7 sm:p-8 flex flex-col gap-6">
          <div
            role="tablist"
            aria-label="Account options"
            className="grid grid-cols-2 p-1 rounded-full bg-surface-high border border-outline-variant/40"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "login"}
              onClick={() => {
                setMode("login");
                setMessage("");
              }}
              className={`py-2 rounded-full text-[13px] font-bold transition-colors cursor-pointer ${
                mode === "login"
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "register"}
              onClick={() => {
                setMode("register");
                setMessage("");
              }}
              className={`py-2 rounded-full text-[13px] font-bold transition-colors cursor-pointer ${
                mode === "register"
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Create account
            </button>
          </div>

          <form onSubmit={submitAccount} className="flex flex-col gap-4">
            {mode === "register" && (
              <label className="flex flex-col gap-1.5 text-[13px] font-bold text-on-surface">
                <span>Full name</span>
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  minLength={2}
                  maxLength={160}
                  autoComplete="name"
                  placeholder="Your name"
                  className={inputClass}
                />
              </label>
            )}

            <label className="flex flex-col gap-1.5 text-[13px] font-bold text-on-surface">
              <span>Email address</span>
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                type="email"
                maxLength={255}
                autoComplete="email"
                placeholder="you@example.com"
                className={inputClass}
              />
            </label>

            <label className="flex flex-col gap-1.5 text-[13px] font-bold text-on-surface">
              <span>Password</span>
              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                type="password"
                minLength={mode === "register" ? 8 : 1}
                maxLength={128}
                autoComplete={
                  mode === "register" ? "new-password" : "current-password"
                }
                placeholder={
                  mode === "register" ? "At least 8 characters" : "Your password"
                }
                className={inputClass}
              />
            </label>

            {message && (
              <p
                role="alert"
                className="rounded-xl bg-[#FFDAD6] text-[#93000A] px-4 py-2.5 text-[13px] font-bold"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="mt-1 w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary py-3.5 px-6 text-[14px] font-bold hover:bg-primary-container disabled:opacity-60 transition-colors cursor-pointer"
            >
              {busy
                ? "Please wait..."
                : mode === "login"
                  ? "Sign In"
                  : "Create Account"}
              {!busy && (
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </form>

          <p className="text-center text-[13px] text-on-surface-variant">
            Prefer to browse first?{" "}
            <Link
              href="/#catalog"
              className="font-bold text-on-surface underline underline-offset-4 hover:text-accent transition-colors"
            >
              Shop as a guest
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
