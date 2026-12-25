"use client";

import {
  ArrowRight,
  Check,
  Headphones,
  Leaf,
  Search,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useMemo, useState } from "react";
import { ProductCard, type CatalogProduct } from "@/components/product-card";
import { SafeImage } from "@/components/safe-image";

const categoryOptions = [
  "Everything",
  "Objects",
  "Textiles",
  "Kitchen",
  "Lighting",
  "Fragrance",
  "Furniture",
];

const categoryTiles = [
  {
    category: "Objects",
    kicker: "Hand-Thrown",
    title: "Objects & Ceramics",
    image: "/images/category-ceramics.jpg",
    alt: "Hand-thrown stoneware pitcher and bowls on a travertine shelf",
    span: "md:col-span-1",
    wide: false,
  },
  {
    category: "Textiles",
    kicker: "Belgian Flax",
    title: "Textiles",
    image: "/images/category-textiles.jpg",
    alt: "Folded Belgian flax linen throws and undyed wool bouclé cushion",
    span: "md:col-span-1",
    wide: false,
  },
  {
    category: "Lighting",
    kicker: "Travertine & Brass",
    title: "Architectural Lighting",
    image: "/images/category-lighting.jpg",
    alt: "Sculptural travertine and aged brass dome table lamp glowing softly",
    span: "md:col-span-2",
    wide: true,
  },
  {
    category: "Kitchen",
    kicker: "Dining Rituals",
    title: "Tableware & Kitchen",
    image: "/images/category-tableware.jpg",
    alt: "Handmade stoneware dinnerware, smoked glass carafe, and oak serving board",
    span: "md:col-span-2",
    wide: true,
  },
  {
    category: "Fragrance",
    kicker: "Botanical",
    title: "Scent & Home",
    image: "/images/story-interior.jpg",
    alt: "Warm terracotta vessel candle glowing on a low travertine coffee table",
    span: "md:col-span-1",
    wide: false,
  },
  {
    category: "Furniture",
    kicker: "Solid Oak & Ash",
    title: "Furniture",
    image: "/images/hero-living.jpg",
    alt: "Minimalist linen lounge armchair and solid oak credenza in sunlit room",
    span: "md:col-span-1",
    wide: false,
  },
] as const;

export function Storefront({ products }: { products: CatalogProduct[] }) {
  const [category, setCategory] = useState("Everything");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("curated");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesCategory =
        category === "Everything" || product.category === category;
      const query = search.trim().toLowerCase();
      const matchesSearch =
        !query ||
        `${product.name} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(query);
      return matchesCategory && matchesSearch;
    });

    if (sort === "price-low") filtered.sort((a, b) => a.price - b.price);
    if (sort === "price-high") filtered.sort((a, b) => b.price - a.price);
    if (sort === "popular")
      filtered.sort((a, b) => b.reviewCount - a.reviewCount);
    if (sort === "curated")
      filtered.sort((a, b) => Number(b.featured) - Number(a.featured));
    return filtered;
  }, [products, category, search, sort]);

  function jumpToCategory(targetCategory: string) {
    setCategory(targetCategory);
    setSearch("");
    const catalog = document.getElementById("catalog");
    if (catalog) {
      catalog.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <main className="flex-1">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 pt-6 pb-20 flex flex-col gap-16 md:gap-20">
        {/* 1. Immersive Editorial Hero */}
        <section
          aria-labelledby="hero-title"
          className="relative overflow-hidden rounded-[28px] bg-surface-container min-h-[520px] md:min-h-[600px] flex items-end md:items-center"
        >
          <SafeImage
            src="/images/hero-living.jpg"
            alt="Sculptural stoneware vase with dried olive branches beside a natural linen armchair in a sunlit limewash room"
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface/95 via-surface/80 to-surface/15" />

          <div className="relative z-10 w-full p-8 sm:p-12 md:p-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-8 flex flex-col items-start gap-5">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-accent">
                Autumn / Winter Edit
              </p>
              <h1
                id="hero-title"
                className="font-display text-[48px] sm:text-[64px] md:text-[82px] font-semibold leading-[0.96] tracking-[-0.02em] text-on-surface text-balance max-w-2xl"
              >
                Quiet Objects for Considered Living
              </h1>
              <p className="text-[16px] leading-[1.65] text-on-surface-variant max-w-lg text-pretty">
                Hand-thrown stoneware, heavy Belgian flax linen, and solid white
                oak pieces crafted in small batches for calm daily rituals.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2.5 rounded-full bg-primary text-on-primary px-8 py-3.5 text-[14px] font-bold tracking-[0.015em] hover:bg-primary-container transition-colors duration-200 whitespace-nowrap"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
                <a
                  href="#categories"
                  className="inline-flex items-center rounded-full bg-surface-lowest/85 backdrop-blur-sm border border-outline-variant/70 text-on-surface px-7 py-3.5 text-[14px] font-bold hover:bg-surface-lowest transition-colors duration-200 whitespace-nowrap"
                >
                  Browse Collections
                </a>
              </div>
            </div>

            <div className="md:col-span-4 md:text-right flex flex-col md:items-end gap-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-on-surface">
                Material Provenance
              </span>
              <p className="text-[13px] leading-relaxed text-on-surface-variant max-w-[240px]">
                Sourced from independent ateliers in Kyoto, Antwerp, and Oaxaca.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Asymmetrical Curated Category Mosaic */}
        <section id="categories" aria-label="Curated collections">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">
            {categoryTiles.map((tile) => (
              <div
                key={tile.category}
                className={`group relative overflow-hidden rounded-[22px] bg-inverse-surface min-h-[270px] md:min-h-[290px] p-7 md:p-8 flex flex-col justify-end ${tile.span}`}
              >
                <SafeImage
                  src={tile.image}
                  alt={tile.alt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                />
                <div
                  className={`absolute inset-0 ${
                    tile.wide
                      ? "bg-gradient-to-r from-inverse-surface/90 via-inverse-surface/55 to-inverse-surface/10"
                      : "bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/45 to-transparent"
                  }`}
                />

                <div className="relative z-10 flex flex-col items-start gap-2 max-w-xs">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-on-primary-container">
                    {tile.kicker}
                  </span>
                  <h2
                    className={`font-display font-medium text-inverse-on-surface leading-[1.08] ${
                      tile.wide ? "text-[34px] md:text-[38px]" : "text-[28px]"
                    }`}
                  >
                    {tile.title}
                  </h2>
                  <button
                    type="button"
                    onClick={() => jumpToCategory(tile.category)}
                    className="mt-2 inline-flex items-center justify-center rounded-full bg-surface-lowest text-on-surface px-5 py-2 text-[12px] font-bold tracking-[0.02em] hover:bg-secondary-container transition-colors duration-200 cursor-pointer"
                  >
                    Browse
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Trust & Brand Values Strip */}
        <section
          aria-label="Brand values"
          className="border-y border-outline-variant/60 py-10"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-start gap-4">
              <Truck
                className="w-6 h-6 text-accent shrink-0 mt-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <h3 className="text-[15px] font-bold text-on-surface">
                  Complimentary Shipping
                </h3>
                <p className="text-[13px] leading-relaxed text-on-surface-variant">
                  Carbon-neutral delivery on orders over $75.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <ShieldCheck
                className="w-6 h-6 text-accent shrink-0 mt-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <h3 className="text-[15px] font-bold text-on-surface">
                  30-Day Home Trial
                </h3>
                <p className="text-[13px] leading-relaxed text-on-surface-variant">
                  Live with your pieces before deciding.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Headphones
                className="w-6 h-6 text-accent shrink-0 mt-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <h3 className="text-[15px] font-bold text-on-surface">
                  Design Concierge
                </h3>
                <p className="text-[13px] leading-relaxed text-on-surface-variant">
                  Personal styling and material guidance.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Leaf
                className="w-6 h-6 text-accent shrink-0 mt-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <h3 className="text-[15px] font-bold text-on-surface">
                  Sustainably Crafted
                </h3>
                <p className="text-[13px] leading-relaxed text-on-surface-variant">
                  Natural glazes, FSC timber, and raw flax.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Dark Espresso Studio Edition Feature Banner */}
        <section
          id="studio-edit"
          aria-labelledby="studio-edit-title"
          className="overflow-hidden rounded-[28px] bg-primary text-on-primary p-8 sm:p-12 md:p-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 flex flex-col gap-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-on-primary-container">
                Limited Studio Edition
              </span>
              <h2
                id="studio-edit-title"
                className="font-display text-[42px] md:text-[52px] font-medium leading-[1.02] text-balance"
              >
                The Raw Earth Series
              </h2>
              <p className="font-mono text-[13px] text-on-primary-container pt-1">
                Nov 15 — Dec 20
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="w-full max-w-[360px] aspect-[4/3] overflow-hidden rounded-[16px] border border-on-primary/15">
                <SafeImage
                  src="/images/category-ceramics.jpg"
                  alt="Unglazed stoneware vessels resting inside an artisan pottery studio"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start gap-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-on-primary-container">
                Kyoto Atelier Collaboration
              </span>
              <h3 className="font-display text-[30px] font-medium leading-tight">
                Autumn Kiln Firing
              </h3>
              <p className="text-[14px] leading-relaxed text-on-primary/80 text-pretty">
                Forty-eight numbered vessels wood-fired over four days,
                celebrating subtle ash-glaze variations and tactile stoneware
                grain.
              </p>
              <button
                type="button"
                onClick={() => jumpToCategory("Objects")}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-surface-lowest text-on-surface px-7 py-3 text-[13px] font-bold hover:bg-secondary-container transition-colors duration-200 cursor-pointer"
              >
                Shop the Edit
              </button>
            </div>
          </div>
        </section>

        {/* 5. Modern Product Discovery Catalog */}
        <section
          id="catalog"
          aria-labelledby="catalog-title"
          className="flex flex-col gap-10 scroll-mt-24"
        >
          <div className="text-center max-w-xl mx-auto flex flex-col gap-3">
            <h2
              id="catalog-title"
              className="font-display text-[40px] md:text-[48px] font-medium leading-tight text-on-surface"
            >
              Curated Objects
            </h2>
            <p className="text-[15px] leading-relaxed text-on-surface-variant text-pretty">
              Enduring pieces for the table, living room, and bath—designed to
              age gracefully alongside your home.
            </p>
          </div>

          {/* Filter, Search & Sort Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-outline-variant/50">
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter by category"
            >
              {categoryOptions.map((option) => {
                const isActive = category === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setCategory(option)}
                    className={`rounded-full px-4 py-2 text-[12px] font-bold tracking-[0.02em] transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                      isActive
                        ? "bg-primary text-on-primary"
                        : "bg-surface-low text-on-surface-variant border border-outline-variant/70 hover:bg-surface-high hover:text-on-surface"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <label className="relative flex items-center">
                <span className="sr-only">Search objects</span>
                <Search
                  className="w-4 h-4 text-on-surface-variant absolute left-4 pointer-events-none"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <input
                  id="catalog-search"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search objects..."
                  className="w-full sm:w-56 rounded-full bg-surface-lowest border border-outline-variant/80 pl-10 pr-4 py-2 text-[13px] text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary outline-none transition-colors"
                />
              </label>

              <label className="flex items-center">
                <span className="sr-only">Sort products</span>
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  aria-label="Sort products"
                  className="w-full sm:w-auto rounded-full bg-surface-lowest border border-outline-variant/80 px-5 py-2 text-[13px] font-bold text-on-surface focus:border-primary outline-none cursor-pointer"
                >
                  <option value="curated">Sort: Featured</option>
                  <option value="popular">Sort: Most Loved</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between text-[12px] text-on-surface-variant -mt-5">
            <span className="font-mono tabular-nums">
              {visibleProducts.length}{" "}
              {visibleProducts.length === 1 ? "object" : "objects"}
            </span>
            <span>Small-batch curated</span>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {visibleProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <div className="py-16 px-6 rounded-[24px] bg-surface-low border border-outline-variant/45 text-center flex flex-col items-center gap-3">
              <h3 className="font-display text-[30px] font-medium text-on-surface">
                No matching objects
              </h3>
              <p className="text-[14px] text-on-surface-variant max-w-sm">
                Try clearing your search or viewing every object in the
                collection.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCategory("Everything");
                }}
                className="mt-2 rounded-full bg-primary text-on-primary px-6 py-2.5 text-[13px] font-bold hover:bg-primary-container transition-colors cursor-pointer"
              >
                Show Everything
              </button>
            </div>
          )}
        </section>

        {/* 6. Understated Brand Story Section */}
        <section
          id="story"
          aria-labelledby="story-title"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center py-4 scroll-mt-24"
        >
          <div className="lg:col-span-6 overflow-hidden rounded-[24px] bg-surface-container">
            <SafeImage
              src="/images/story-interior.jpg"
              alt="Serene interior with limewash plaster walls, sheer linen drapery, and a sculpted white oak lounge chair"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-accent">
              Our Philosophy
            </span>
            <h2
              id="story-title"
              className="font-display text-[40px] md:text-[50px] font-medium leading-[1.06] text-on-surface text-balance"
            >
              Crafted for Quiet Living
            </h2>
            <p className="text-[16px] leading-[1.7] text-on-surface-variant max-w-prose">
              Founded in 2019, Morrow &amp; Co. partners directly with
              family-run ceramicists, weavers, and woodworkers. We believe the
              objects we touch each morning—a stoneware mug, a heavy linen
              throw, a warm brass lamp—should bring stillness to the everyday.
            </p>
            <p className="text-[15px] leading-[1.7] text-on-surface-variant max-w-prose">
              Every piece is produced in measured quantities using honest,
              unbleached materials that deepen in character over decades of use.
            </p>
            <a
              href="#newsletter"
              className="mt-2 inline-flex items-center gap-2 text-[14px] font-bold text-on-surface border-b border-primary pb-1 hover:text-accent hover:border-accent transition-colors duration-200"
            >
              <span>Read the Studio Journal</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* 7. Minimal Newsletter Signup */}
        <section
          id="newsletter"
          aria-labelledby="newsletter-title"
          className="rounded-[28px] bg-surface-low border border-outline-variant/55 p-8 sm:p-12 md:p-16 text-center scroll-mt-24"
        >
          <div className="max-w-lg mx-auto flex flex-col items-center gap-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
              The Morrow Journal
            </span>
            <h2
              id="newsletter-title"
              className="font-display text-[38px] md:text-[46px] font-medium leading-tight text-on-surface text-balance"
            >
              Notes from the Studio
            </h2>
            <p className="text-[15px] leading-relaxed text-on-surface-variant">
              Receive early access to small-batch kiln releases, seasonal
              lookbooks, and quiet home essays.
            </p>

            {subscribed ? (
              <p
                role="status"
                className="mt-3 inline-flex items-center gap-2 text-[14px] font-bold text-sage"
              >
                <Check className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                Thank you—you are on the list for our next studio note.
              </p>
            ) : (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!email.trim()) return;
                  setSubscribed(true);
                  setEmail("");
                }}
                className="mt-3 w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@domain.com"
                  className="flex-1 rounded-full bg-surface-lowest border border-outline-variant/80 px-6 py-3 text-[14px] text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-8 py-3 text-[14px] font-bold hover:bg-primary-container transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
