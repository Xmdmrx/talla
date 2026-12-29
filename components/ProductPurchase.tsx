"use client";

import { useMemo, useState } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import type { Dictionary, Locale } from "@/lib/i18n";

export type VariantData = {
  id: string;
  stock: number;
  colorId: string;
  sizeId: string;
};

export type VariantOptionData = {
  colors: { id: string; slug: string; nameAr: string; nameEn: string; hex: string }[];
  sizes: { id: string; label: string }[];
};

export default function ProductPurchase({
  product,
  variants,
  options,
  locale,
  dict,
}: {
  product: {
    id: string;
    slug: string;
    nameAr: string;
    nameEn: string;
    priceRegular: number;
    priceSale: number | null;
    image?: string;
  };
  variants: VariantData[];
  options: VariantOptionData;
  locale: Locale;
  dict: Dictionary;
}) {
  const cart = useCart();
  const [colorId, setColorId] = useState<string | null>(null);
  const [sizeId, setSizeId] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  // availability matrix
  const availableColors = useMemo(
    () => new Set(variants.filter((v) => v.stock > 0).map((v) => v.colorId)),
    [variants]
  );
  const availableSizes = useMemo(
    () => new Set(variants.filter((v) => v.stock > 0 && (colorId === null || v.colorId === colorId)).map((v) => v.sizeId)),
    [variants, colorId]
  );

  const selected = variants.find((v) => v.colorId === colorId && v.sizeId === sizeId);
  const stock = selected?.stock ?? 0;

  const price = product.priceSale ?? product.priceRegular;

  function handleAdd() {
    if (!selected || stock <= 0) return;
    const color = options.colors.find((c) => c.id === colorId)!;
    cart.add({
      variantId: selected.id,
      productId: product.id,
      slug: product.slug,
      nameAr: product.nameAr,
      nameEn: product.nameEn,
      colorAr: color.nameAr,
      colorEn: color.nameEn,
      sizeLabel: options.sizes.find((s) => s.id === sizeId)!.label,
      price,
      qty,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  }

  const canAdd = colorId !== null && sizeId !== null && stock > 0;

  return (
    <div>
      {/* price */}
      <div className="mt-5 flex items-baseline gap-3">
        <span className="text-2xl font-semibold text-burgundy">{formatPrice(price, locale)}</span>
        {product.priceSale && (
          <>
            <span className="text-sm text-charcoal/40 line-through">
              {formatPrice(product.priceRegular, locale)}
            </span>
            <span className="bg-burgundy px-2 py-0.5 text-xs text-ivory">
              {dict.misc.egp}
            </span>
          </>
        )}
      </div>

      {/* color */}
      <div className="mt-7">
        <p className="text-xs tracking-wide text-charcoal/70">
          {dict.product.color}: <span className="font-medium text-charcoal">
            {colorId
              ? (locale === "ar"
                  ? options.colors.find((c) => c.id === colorId)!.nameAr
                  : options.colors.find((c) => c.id === colorId)!.nameEn)
              : dict.product.selectColor}
          </span>
        </p>
        <div className="mt-2.5 flex flex-wrap gap-3">
          {options.colors.map((c) => {
            const disabled = !availableColors.has(c.id);
            const active = colorId === c.id;
            return (
              <button
                key={c.id}
                type="button"
                disabled={disabled}
                onClick={() => {
                  setColorId(active ? null : c.id);
                  setSizeId(null);
                }}
                title={locale === "ar" ? c.nameAr : c.nameEn}
                aria-label={locale === "ar" ? c.nameAr : c.nameEn}
                className={`h-9 w-9 rounded-full border-2 transition-all ${
                  active ? "border-burgundy ring-1 ring-burgundy ring-offset-2" : disabled ? "border-transparent opacity-25" : "border-beige hover:border-burgundy"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            );
          })}
        </div>
      </div>

      {/* size */}
      <div className="mt-6">
        <p className="text-xs tracking-wide text-charcoal/70">
          {dict.product.size}: <span className="font-medium text-charcoal">
            {sizeId ? options.sizes.find((s) => s.id === sizeId)!.label : dict.product.selectSize}
          </span>
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {options.sizes.map((s) => {
            const v = variants.find((x) => x.colorId === colorId && x.sizeId === s.id);
            const disabled = colorId !== null && (!v || v.stock <= 0);
            const active = sizeId === s.id;
            return (
              <button
                key={s.id}
                type="button"
                disabled={disabled}
                onClick={() => setSizeId(active ? null : s.id)}
                className={`min-w-12 border px-3 py-2 text-sm transition-colors ${
                  active
                    ? "border-burgundy bg-burgundy text-ivory"
                    : disabled
                      ? "cursor-not-allowed border-beige text-charcoal/25 line-through"
                      : "border-beige text-charcoal/80 hover:border-burgundy"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
        {colorId && sizeId === null && availableSizes.size === 0 && (
          <p className="mt-2 text-xs text-burgundy">{dict.product.outOfStock}</p>
        )}
      </div>

      {/* stock + quantity */}
      {selected && (
        <p className="mt-4 text-xs">
          {stock > 5 ? (
            <span className="text-emerald-700">✓ {dict.product.inStock}</span>
          ) : stock > 0 ? (
            <span className="text-amber-700">{dict.product.lowStock} ({stock})</span>
          ) : (
            <span className="text-burgundy">{dict.product.outOfStock}</span>
          )}
        </p>
      )}

      {selected && stock > 0 && (
        <div className="mt-5">
          <p className="mb-2 text-xs text-charcoal/70">{dict.product.quantity}</p>
          <div className="inline-flex items-center border border-beige">
            <button
              type="button"
              className="px-4 py-2 text-lg leading-none hover:text-burgundy"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              −
            </button>
            <span className="w-10 text-center text-sm">{qty}</span>
            <button
              type="button"
              className="px-4 py-2 text-lg leading-none hover:text-burgundy"
              onClick={() => setQty((q) => Math.min(stock, q + 1))}
            >
              +
            </button>
          </div>
        </div>
      )}

      {/* actions */}
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          disabled={!canAdd}
          onClick={handleAdd}
          className="flex-1 bg-burgundy px-8 py-4 text-sm tracking-wide text-ivory transition-colors hover:bg-burgundy-dark disabled:cursor-not-allowed disabled:opacity-40"
        >
          {added ? dict.cart.added : dict.actions.addToCart}
        </button>
        <button
          type="button"
          disabled={!canAdd}
          onClick={handleAdd}
          className="flex-1 border border-burgundy px-8 py-4 text-sm tracking-wide text-burgundy transition-colors hover:bg-burgundy hover:text-ivory disabled:cursor-not-allowed disabled:opacity-40"
        >
          {dict.actions.buyNow}
        </button>
      </div>
    </div>
  );
}
