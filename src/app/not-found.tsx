import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center px-5 py-28 text-center gap-4">
      <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-accent">
        404
      </span>
      <h1 className="font-display text-[48px] font-medium leading-tight text-on-surface">
        Page not found
      </h1>
      <p className="text-[15px] text-on-surface-variant max-w-sm">
        We couldn’t find the page you were looking for.
      </p>
      <Link
        href="/"
        className="mt-2 inline-flex items-center rounded-full bg-primary text-on-primary px-8 py-3 text-[14px] font-bold hover:bg-primary-container transition-colors"
      >
        Return to Shop
      </Link>
    </main>
  );
}
