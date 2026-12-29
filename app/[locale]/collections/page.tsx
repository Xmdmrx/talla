import Link from "next/link";
import { db } from "@/lib/db";
import { getDict } from "@/lib/i18n";

export const metadata = { title: "Collections" };

export default async function CollectionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const d = getDict(locale);
  const isAr = locale === "ar";

  const collections = await db.collection.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <h1 className="font-display mb-2 text-3xl text-burgundy">{d.nav.collections}</h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((c) => (
          <Link
            key={c.id}
            href={`/${locale}/collections/${c.slug}`}
            className="card-img-zoom group block border border-beige bg-ivory"
          >
            <div className="overflow-hidden bg-beige">
              <img
                src={c.banner ?? "/images/placeholder.svg"}
                alt={isAr ? c.nameAr : c.nameEn}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="p-5 text-center">
              <h2 className="font-display text-xl text-burgundy">{isAr ? c.nameAr : c.nameEn}</h2>
              <p className="mt-2 text-xs text-charcoal/60">
                {isAr ? c.descriptionAr : c.descriptionEn}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
