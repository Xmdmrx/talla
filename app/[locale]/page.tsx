import Link from "next/link";
import { db } from "@/lib/db";
import { getDict } from "@/lib/i18n";
import ProductCard from "@/components/ProductCard";
import NewsletterForm from "@/components/NewsletterForm";


export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const d = getDict(locale);
  const isAr = locale === "ar";

  const [categories, newArrivals, bestSellers, collections] = await Promise.all([
    db.category.findMany({
      where: { isActive: true, parentId: null },
      orderBy: { sortOrder: "asc" },
      take: 6,
    }),
    db.product.findMany({
      where: { status: "ACTIVE", isNewArrival: true },
      include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
      orderBy: { createdAt: "desc" },
      take: 4,
    }),
    db.product.findMany({
      where: { status: "ACTIVE", isBestSeller: true },
      include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
      orderBy: { createdAt: "desc" },
      take: 4,
    }),
    db.collection.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
  ]);

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-beige">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-20 md:grid-cols-2 md:py-28">
          <div className="order-2 md:order-1">
            <p className="text-xs tracking-[0.3em] text-gold uppercase">{d.home.heroKicker}</p>
            <h1 className="font-display mt-4 text-4xl leading-tight text-burgundy md:text-6xl">
              {d.home.heroTitle}
            </h1>
            <p className="mt-5 max-w-md text-sm leading-8 text-charcoal/70 md:text-base">
              {d.home.heroDesc}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={`/${locale}/shop`}
                className="bg-burgundy px-8 py-3.5 text-sm tracking-wide text-ivory transition-colors hover:bg-burgundy-dark"
              >
                {d.actions.shopNow}
              </Link>
              <Link
                href={`/${locale}/collections`}
                className="border border-burgundy px-8 py-3.5 text-sm tracking-wide text-burgundy transition-colors hover:bg-burgundy hover:text-ivory"
              >
                {d.actions.explore}
              </Link>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="absolute -top-4 -start-4 h-full w-full border border-gold" aria-hidden />
              <img
                src="/images/placeholder.svg"
                alt={d.brand}
                className="relative aspect-[4/5] w-full max-w-md mx-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8 text-center">
          <h2 className="font-display text-3xl text-burgundy">{d.home.featuredCategories}</h2>
          <div className="mx-auto mt-3 h-px w-16 bg-gold" />
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/${locale}/shop?category=${c.slug}`}
              className="card-img-zoom group block text-center"
            >
              <div className="overflow-hidden bg-beige">
                <img
                  src={c.image ?? "/images/placeholder.svg"}
                  alt={isAr ? c.nameAr : c.nameEn}
                  className="aspect-square w-full object-cover"
                  loading="lazy"
                />
              </div>
              <p className="mt-3 text-sm font-medium group-hover:text-burgundy">
                {isAr ? c.nameAr : c.nameEn}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Collections strip ── */}
      <section className="bg-charcoal py-14 text-ivory">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-12 gap-y-4 px-4 text-center">
          {collections.map((c) => (
            <Link
              key={c.id}
              href={`/${locale}/collections/${c.slug}`}
              className="font-display text-lg tracking-wide text-ivory/90 hover:text-gold"
            >
              {isAr ? c.nameAr : c.nameEn}
            </Link>
          ))}
        </div>
      </section>

      {/* ── New Arrivals ── */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-3xl text-burgundy">{d.home.newArrivals}</h2>
          <Link href={`/${locale}/shop?sort=newest`} className="link-underline text-sm text-charcoal/70">
            {d.actions.viewAll}
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} locale={locale as "ar" | "en"} />
          ))}
        </div>
      </section>

      {/* ── Brand story ── */}
      <section className="bg-beige/60 py-20">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <p className="text-xs tracking-[0.3em] text-gold uppercase">{d.home.brandStoryKicker}</p>
          <h2 className="font-display mt-3 text-3xl text-burgundy">{d.home.brandStoryTitle}</h2>
          <p className="mt-6 text-sm leading-8 text-charcoal/75">{d.home.brandStory}</p>
        </div>
      </section>

      {/* ── Best sellers ── */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-3xl text-burgundy">{d.home.bestSellers}</h2>
          <Link href={`/${locale}/shop?sort=best`} className="link-underline text-sm text-charcoal/70">
            {d.actions.viewAll}
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} locale={locale as "ar" | "en"} />
          ))}
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="border-t border-beige py-16">
        <div className="mx-auto max-w-xl px-4 text-center">
          <h2 className="font-display text-2xl text-burgundy">{d.home.newsletter}</h2>
          <p className="mt-3 text-sm text-charcoal/65">{d.home.newsletterDesc}</p>
          <NewsletterForm locale={locale as "ar" | "en"} dict={d} />
        </div>
      </section>
    </div>
  );
}
