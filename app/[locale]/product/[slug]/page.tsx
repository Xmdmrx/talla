import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDict } from "@/lib/i18n";
import { getProductBySlug, getRelatedProducts } from "@/lib/queries";
import ProductGallery from "@/components/ProductGallery";
import ProductPurchase from "@/components/ProductPurchase";
import SizeGuide from "@/components/SizeGuide";
import ProductCard from "@/components/ProductCard";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  return {
    title: locale === "ar" ? product.nameAr : product.nameEn,
    description: locale === "ar" ? product.shortDescAr : product.shortDescEn,
    openGraph: { images: product.images[0]?.url ? [product.images[0].url] : [] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { locale, slug } = await params;
  const d = getDict(locale);
  const isAr = locale === "ar";

  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product.id, product.categoryId);

  const colorMap = new Map<string, { id: string; slug: string; nameAr: string; nameEn: string; hex: string }>();
  const sizeMap = new Map<string, { id: string; label: string }>();
  for (const v of product.variants) {
    colorMap.set(v.colorId, { id: v.colorId, slug: v.color.slug, nameAr: v.color.nameAr, nameEn: v.color.nameEn, hex: v.color.hex });
    sizeMap.set(v.sizeId, { id: v.sizeId, label: v.size.label });
  }

  const chartRows = product.sizeChart
    ? [...product.sizeChart.rows].sort((a, b) =>
        a.size.sortOrder - b.size.sortOrder
      ).map((r) => ({
        size: { label: r.size.label },
        chest: r.chest,
        waist: r.waist,
        hips: r.hips,
        shoulder: r.shoulder,
        sleeve: r.sleeve,
        totalLength: r.totalLength,
        pantsLength: r.pantsLength,
      }))
    : [];

  const totalStock = product.variants.reduce((s, v) => s + v.stock, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* breadcrumbs */}
      <nav className="mb-6 text-xs text-charcoal/50">
        <Link href={`/${locale}`} className="hover:text-burgundy">{d.nav.home}</Link>
        <span className="mx-2">/</span>
        <Link href={`/${locale}/shop`} className="hover:text-burgundy">{d.nav.shop}</Link>
        <span className="mx-2">/</span>
        <Link href={`/${locale}/shop?category=${product.category.slug}`} className="hover:text-burgundy">
          {isAr ? product.category.nameAr : product.category.nameEn}
        </Link>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery
          images={product.images.map((i) => ({ url: i.url, alt: isAr ? i.altAr : i.altEn }))}
          alt={isAr ? product.nameAr : product.nameEn}
        />

        <div>
          <h1 className="font-display text-3xl leading-snug text-burgundy md:text-4xl">
            {isAr ? product.nameAr : product.nameEn}
          </h1>
          <p className="mt-2 text-xs tracking-[0.25em] text-charcoal/40 uppercase">
            {isAr ? product.category.nameAr : product.category.nameEn} · {product.sku}
          </p>

          <ProductPurchase
            product={{
              id: product.id,
              slug: product.slug,
              nameAr: product.nameAr,
              nameEn: product.nameEn,
              priceRegular: product.priceRegular,
              priceSale: product.priceSale,
              image: product.images[0]?.url,
            }}
            variants={product.variants.map((v) => ({
              id: v.id,
              stock: v.stock,
              colorId: v.colorId,
              sizeId: v.sizeId,
            }))}
            options={{
              colors: [...colorMap.values()],
              sizes: [...sizeMap.values()].sort((a, b) => {
                // keep natural order from variants
                const ia = product.variants.findIndex((v) => v.sizeId === a.id);
                const ib = product.variants.findIndex((v) => v.sizeId === b.id);
                return ia - ib;
              }),
            }}
            locale={locale as "ar" | "en"}
            dict={d}
          />

          <div className="mt-6">
            <SizeGuide rows={chartRows} dict={d} />
          </div>

          {/* info accordion sections */}
          <div className="mt-8 divide-y divide-beige border-y border-beige">
            <Section title={dictLabel(d.product.description)}>
              <p className="text-sm leading-8 text-charcoal/75">{isAr ? product.descriptionAr : product.descriptionEn}</p>
            </Section>
            <Section title={dictLabel(d.product.material)}>
              <p className="text-sm leading-8 text-charcoal/75">{isAr ? product.materialAr : product.materialEn}</p>
            </Section>
            <Section title={dictLabel(d.product.care)}>
              <p className="text-sm leading-8 text-charcoal/75">{isAr ? product.careAr : product.careEn}</p>
            </Section>
            <Section title={dictLabel(d.product.shipping)}>
              <p className="text-sm leading-8 text-charcoal/75">
                {isAr
                  ? "التوصيل لجميع محافظات مصر خلال ٢-٥ أيام عمل. الاستبدال والإرجاع متاح خلال ١٤ يومًا من الاستلام بحالة القطعة الأصلية."
                  : "Delivery to all Egyptian governorates within 2–5 business days. Returns and exchanges available within 14 days of delivery in original condition."}
              </p>
            </Section>
          </div>
        </div>
      </div>

      {/* related */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-display mb-8 text-2xl text-burgundy">{d.product.related}</h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} locale={locale as "ar" | "en"} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function dictLabel(s: string) {
  return s;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group py-4">
      <summary className="cursor-pointer list-none text-sm font-semibold tracking-wide text-charcoal marker:hidden">
        <span className="flex items-center justify-between">
          {title}
          <span className="text-gold transition-transform group-open:rotate-45">＋</span>
        </span>
      </summary>
      <div className="mt-3">{children}</div>
    </details>
  );
}
