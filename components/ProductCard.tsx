import Link from "next/link";
import { formatPrice, discountPercent } from "@/lib/format";
import type { Locale } from "@/lib/i18n";

export type ProductCardData = {
  id: string;
  slug: string;
  nameAr: string;
  nameEn: string;
  priceRegular: number;
  priceSale: number | null;
  images: { url: string; altAr?: string | null; altEn?: string | null }[];
};

export default function ProductCard({
  product,
  locale,
}: {
  product: ProductCardData;
  locale: Locale;
}) {
  const name = locale === "ar" ? product.nameAr : product.nameEn;
  const alt = locale === "ar" ? product.images[0]?.altAr : product.images[0]?.altEn;
  const price = product.priceSale ?? product.priceRegular;
  const off = discountPercent(product.priceRegular, product.priceSale);

  return (
    <Link href={`/${locale}/product/${product.slug}`} className="card-img-zoom group block">
      <div className="relative overflow-hidden bg-beige">
        <img
          src={product.images[0]?.url ?? "/images/placeholder.svg"}
          alt={alt ?? name}
          className="aspect-[4/5] w-full object-cover"
          loading="lazy"
        />
        {off !== null && (
          <span className="absolute top-3 start-3 bg-burgundy px-2.5 py-1 text-[11px] tracking-wide text-ivory">
            {locale === "ar" ? `خصم ${off}%` : `-${off}%`}
          </span>
        )}
        {product.priceSale && product.priceSale !== product.priceRegular && off === null && (
          <span className="absolute top-3 start-3 bg-burgundy px-2.5 py-1 text-[11px] text-ivory">SALE</span>
        )}
      </div>
      <div className="pt-3">
        <h3 className="text-sm font-medium text-charcoal transition-colors group-hover:text-burgundy">
          {name}
        </h3>
        <p className="mt-1.5 flex items-baseline gap-2.5">
          <span className="text-sm font-semibold text-burgundy">{formatPrice(price, locale)}</span>
          {product.priceSale && (
            <span className="text-xs text-charcoal/40 line-through">
              {formatPrice(product.priceRegular, locale)}
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}
