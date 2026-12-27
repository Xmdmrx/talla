import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getDict } from "@/lib/i18n";
import ProductCard from "@/components/ProductCard";

type Props = { params: Promise<{ locale: string; slug: string }> };

export default async function CollectionPage({ params }: Props) {
  const { locale, slug } = await params;
  const d = getDict(locale);
  const isAr = locale === "ar";

  const collection = await db.collection.findUnique({
    where: { slug },
    include: {
      products: {
        orderBy: { sortOrder: "asc" },
        include: {
          product: {
            include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
          },
        },
      },
    },
  });
  if (!collection || !collection.isActive) notFound();

  const products = collection.products.map((pc) => pc.product);

  return (
    <div>
      {/* banner */}
      <section className="bg-beige py-16 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <p className="text-xs tracking-[0.3em] text-gold uppercase">{d.nav.collections}</p>
          <h1 className="font-display mt-3 text-4xl text-burgundy">
            {isAr ? collection.nameAr : collection.nameEn}
          </h1>
          {(isAr ? collection.descriptionAr : collection.descriptionEn) && (
            <p className="mt-4 text-sm leading-7 text-charcoal/70">
              {isAr ? collection.descriptionAr : collection.descriptionEn}
            </p>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12">
        {products.length === 0 ? (
          <p className="py-16 text-center text-sm text-charcoal/60">{d.product.none}</p>
        ) : (
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} locale={locale as "ar" | "en"} />
            ))}
          </div>
        )}
        <div className="mt-10 text-center">
          <Link href={`/${locale}/shop`} className="link-underline text-sm text-burgundy">
            {d.actions.viewAll}
          </Link>
        </div>
      </div>
    </div>
  );
}
