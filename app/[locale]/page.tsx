import Link from "next/link";
import { db } from "@/lib/db";
import { getDict } from "@/lib/i18n";
import ProductCard from "@/components/ProductCard";


export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const d = getDict(locale);

  const products = await db.product.findMany({
    where: { status: "ACTIVE", deletedAt: null },
    include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
    orderBy: { createdAt: "desc" },
    take: 4,
  });

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-beige">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 md:grid-cols-2">
          <div className="order-2 md:order-1">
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
                href={`/${locale}/contact`}
                className="border border-burgundy px-8 py-3.5 text-sm tracking-wide text-burgundy transition-colors hover:bg-burgundy hover:text-ivory"
              >
                {d.nav.contact}
              </Link>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <img
              src="/images/categories/suits.jpg"
              alt={d.home.heroTitle}
              className="aspect-[4/5] w-full max-w-md mx-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* ── Products ── */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-3xl text-burgundy">{d.home.products}</h2>
          <Link href={`/${locale}/shop`} className="link-underline text-sm text-charcoal/70">
            {d.actions.viewAll}
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} locale={locale as "ar" | "en"} />
          ))}
        </div>
      </section>
    </div>
  );
}
