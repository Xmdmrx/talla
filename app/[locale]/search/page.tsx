import { getDict } from "@/lib/i18n";
import { getShopPage } from "@/lib/queries";
import ProductCard from "@/components/ProductCard";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export const metadata = { title: "Search" };

export default async function SearchPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const raw = await searchParams;
  const d = getDict(locale);
  const q = typeof raw.q === "string" ? raw.q : "";

  const { items, total } = await getShopPage({ q, sort: raw.sort as string | undefined });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="font-display text-3xl text-burgundy">{d.search.title}</h1>

      <form action={`/${locale}/search`} className="mt-6 flex max-w-xl">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder={d.actions.search}
          className="w-full border border-beige bg-white px-4 py-3 text-sm outline-none focus:border-gold"
        />
        <button type="submit" className="shrink-0 bg-burgundy px-6 text-sm text-ivory hover:bg-burgundy-dark">
          {d.actions.filter}
        </button>
      </form>

      {q && (
        <p className="mt-6 text-sm text-charcoal/60">
          {d.search.resultsFor} «{q}» — {total} {d.shop.resultsCount}
        </p>
      )}

      {q && items.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-sm text-charcoal/60">{d.search.noResults}</p>
          <p className="mt-2 text-xs text-charcoal/40">{d.search.hint}</p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} locale={locale as "ar" | "en"} />
          ))}
        </div>
      )}
    </div>
  );
}
