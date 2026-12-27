import Link from "next/link";
import { db } from "@/lib/db";
import { getDict } from "@/lib/i18n";
import { getShopPage, type ShopSearchParams } from "@/lib/queries";
import ProductCard from "@/components/ProductCard";

export const metadata = { title: "Shop" };

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function pick(sp: Record<string, string | string[] | undefined>, key: string): string | undefined {
  const v = sp[key];
  return typeof v === "string" && v.length > 0 ? v : undefined;
}

export default async function ShopPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const raw = await searchParams;
  const d = getDict(locale);
  const isAr = locale === "ar";

  const sp: ShopSearchParams = {
    category: pick(raw, "category"),
    size: pick(raw, "size"),
    color: pick(raw, "color"),
    min: pick(raw, "min"),
    max: pick(raw, "max"),
    inStock: pick(raw, "inStock"),
    sale: pick(raw, "sale"),
    sort: pick(raw, "sort"),
    q: pick(raw, "q"),
    collection: pick(raw, "collection"),
    page: pick(raw, "page"),
  };

  const [{ items, total, page, pageCount }, categories, sizes, colors] = await Promise.all([
    getShopPage(sp),
    db.category.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
    db.size.findMany({ orderBy: { sortOrder: "asc" } }),
    db.color.findMany({ orderBy: { nameEn: "asc" } }),
  ]);

  const buildHref = (overrides: Partial<ShopSearchParams>) => {
    const merged = { ...sp, ...overrides };
    const qs = Object.entries(merged)
      .filter(([k, v]) => v && k !== "page" && !(k === "sort" && v === "newest"))
      .map(([k, v]) => `${k}=${encodeURIComponent(v as string)}`)
      .join("&");
    return `/${locale}/shop${qs ? `?${qs}` : ""}`;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="font-display text-3xl text-burgundy">{d.shop.title}</h1>
      <p className="mt-1 text-sm text-charcoal/60">
        {total} {d.shop.resultsCount}
      </p>

      <div className="mt-8 flex flex-col gap-10 lg:flex-row">
        {/* ── Filters sidebar ── */}
        <aside className="w-full shrink-0 lg:w-60">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold tracking-wide">{d.actions.filter}</h2>
            <Link href={`/${locale}/shop`} className="text-xs text-burgundy link-underline">
              {d.actions.clearFilters}
            </Link>
          </div>

          <FilterGroup title={d.shop.category}>
            {categories.map((c) => (
              <Link
                key={c.id}
                href={buildHref({ category: sp.category === c.slug ? undefined : c.slug })}
                className={`block py-1 text-sm ${sp.category === c.slug ? "font-semibold text-burgundy" : "text-charcoal/70 hover:text-burgundy"}`}
              >
                {isAr ? c.nameAr : c.nameEn}
              </Link>
            ))}
          </FilterGroup>

          <FilterGroup title={d.shop.size}>
            <div className="flex flex-wrap gap-2">
              {sizes.map((s) => (
                <Link
                  key={s.id}
                  href={buildHref({ size: sp.size === s.label ? undefined : s.label })}
                  className={`border px-3 py-1 text-xs ${sp.size === s.label ? "border-burgundy bg-burgundy text-ivory" : "border-beige text-charcoal/70 hover:border-burgundy"}`}
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </FilterGroup>

          <FilterGroup title={d.shop.color}>
            <div className="flex flex-wrap gap-2.5">
              {colors.map((c) => (
                <Link
                  key={c.id}
                  href={buildHref({ color: sp.color === c.slug ? undefined : c.slug })}
                  title={isAr ? c.nameAr : c.nameEn}
                  aria-label={isAr ? c.nameAr : c.nameEn}
                  className={`h-7 w-7 rounded-full border-2 ${sp.color === c.slug ? "border-burgundy" : "border-transparent"}`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </FilterGroup>

          <FilterGroup title={d.shop.price}>
            <div className="flex items-center gap-2 text-sm">
              <form action={`/${locale}/shop`} className="flex w-full items-center gap-2">
                {sp.category && <input type="hidden" name="category" value={sp.category} />}
                {sp.size && <input type="hidden" name="size" value={sp.size} />}
                {sp.color && <input type="hidden" name="color" value={sp.color} />}
                <input
                  type="number"
                  name="min"
                  placeholder={d.shop.min}
                  defaultValue={sp.min}
                  className="w-full border border-beige px-2 py-1.5 text-xs outline-none focus:border-gold"
                />
                <span className="text-charcoal/40">—</span>
                <input
                  type="number"
                  name="max"
                  placeholder={d.shop.max}
                  defaultValue={sp.max}
                  className="w-full border border-beige px-2 py-1.5 text-xs outline-none focus:border-gold"
                />
                <button className="shrink-0 bg-burgundy px-3 py-1.5 text-xs text-ivory">
                  {d.actions.applyFilters}
                </button>
              </form>
            </div>
          </FilterGroup>

          <FilterGroup title={d.shop.availability}>
            <Link
              href={buildHref({ inStock: sp.inStock === "1" ? undefined : "1" })}
              className={`block py-1 text-sm ${sp.inStock === "1" ? "font-semibold text-burgundy" : "text-charcoal/70"}`}
            >
              {sp.inStock === "1" ? "✓ " : ""}{d.shop.inStockOnly}
            </Link>
            <Link
              href={buildHref({ sale: sp.sale === "1" ? undefined : "1" })}
              className={`block py-1 text-sm ${sp.sale === "1" ? "font-semibold text-burgundy" : "text-charcoal/70"}`}
            >
              {sp.sale === "1" ? "✓ " : ""}{d.shop.onSale}
            </Link>
          </FilterGroup>
        </aside>

        {/* ── Product grid ── */}
        <div className="flex-1">
          {/* sort bar */}
          <div className="mb-6 flex flex-wrap items-center gap-2 border-b border-beige pb-4 text-xs">
            <span className="text-charcoal/50">{d.shop.sortBy}:</span>
            {(
              [
                ["newest", d.shop.sort.newest],
                ["best", d.shop.sort.bestSelling],
                ["price_asc", d.shop.sort.priceAsc],
                ["price_desc", d.shop.sort.priceDesc],
              ] as const
            ).map(([key, label]) => (
              <Link
                key={key}
                href={buildHref({ sort: key })}
                className={`px-2 py-1 ${sp.sort === key || (!sp.sort && key === "newest") ? "bg-burgundy text-ivory" : "text-charcoal/70 hover:text-burgundy"}`}
              >
                {label}
              </Link>
            ))}
          </div>

          {items.length === 0 ? (
            <p className="py-20 text-center text-sm text-charcoal/60">{d.product.none}</p>
          ) : (
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
              {items.map((p) => (
                <ProductCard key={p.id} product={p} locale={locale as "ar" | "en"} />
              ))}
            </div>
          )}

          {/* pagination */}
          {pageCount > 1 && (
            <div className="mt-12 flex justify-center gap-2">
              {Array.from({ length: pageCount }, (_, i) => i + 1).map((p) => {
                const qs = Object.entries({ ...sp, page: String(p) })
                  .filter(([, v]) => v)
                  .map(([k, v]) => `${k}=${encodeURIComponent(v as string)}`)
                  .join("&");
                return (
                  <Link
                    key={p}
                    href={`/${locale}/shop${qs ? `?${qs}` : ""}`}
                    className={`flex h-9 w-9 items-center justify-center text-sm ${p === page ? "bg-burgundy text-ivory" : "border border-beige text-charcoal/70 hover:border-burgundy"}`}
                  >
                    {p}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6 border-b border-beige pb-5">
      <h3 className="mb-3 text-xs font-semibold tracking-wide text-charcoal/80">{title}</h3>
      {children}
    </div>
  );
}
