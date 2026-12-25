import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-outline-variant/55 bg-surface-low mt-auto">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 pb-12 border-b border-outline-variant/45">
          <div className="md:col-span-4 flex flex-col gap-4">
            <Link
              href="/"
              className="font-display text-[30px] font-medium tracking-[-0.02em] text-on-surface w-fit hover:text-accent transition-colors"
            >
              Morrow &amp; Co.
            </Link>
            <p className="text-[14px] leading-relaxed text-on-surface-variant max-w-xs">
              Thoughtfully curated homeware, ceramics, and natural textiles made
              for quiet daily rituals.
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="text-[12px] font-bold tracking-[0.06em] uppercase text-on-surface">
              Shop
            </h3>
            <ul className="flex flex-col gap-2.5 text-[14px] text-on-surface-variant">
              <li>
                <Link href="/#catalog" className="hover:text-on-surface transition-colors">
                  All Objects
                </Link>
              </li>
              <li>
                <Link href="/#categories" className="hover:text-on-surface transition-colors">
                  Collections
                </Link>
              </li>
              <li>
                <Link href="/#catalog" className="hover:text-on-surface transition-colors">
                  Lighting
                </Link>
              </li>
              <li>
                <Link href="/#catalog" className="hover:text-on-surface transition-colors">
                  Textiles
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="text-[12px] font-bold tracking-[0.06em] uppercase text-on-surface">
              Company
            </h3>
            <ul className="flex flex-col gap-2.5 text-[14px] text-on-surface-variant">
              <li>
                <Link href="/#story" className="hover:text-on-surface transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/#studio-edit" className="hover:text-on-surface transition-colors">
                  Atelier Series
                </Link>
              </li>
              <li>
                <Link href="/#newsletter" className="hover:text-on-surface transition-colors">
                  Journal
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="text-[12px] font-bold tracking-[0.06em] uppercase text-on-surface">
              Client Care
            </h3>
            <ul className="flex flex-col gap-2.5 text-[14px] text-on-surface-variant">
              <li>
                <Link href="/checkout" className="hover:text-on-surface transition-colors">
                  Shipping &amp; Orders
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-on-surface transition-colors">
                  Order History
                </Link>
              </li>
              <li>
                <a
                  href="mailto:hello@morrow.example"
                  className="hover:text-on-surface transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="text-[12px] font-bold tracking-[0.06em] uppercase text-on-surface">
              Showroom
            </h3>
            <p className="text-[14px] leading-relaxed text-on-surface-variant">
              214 Mercer Street
              <br />
              Portland, OR 97209
              <br />
              Tue – Sun, 10am – 6pm
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-on-surface-variant">
          <span>© 2026 Morrow &amp; Co. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <Link href="/#catalog" className="hover:text-on-surface transition-colors">
              Explore Collection
            </Link>
            <Link href="/account" className="hover:text-on-surface transition-colors">
              Account
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
