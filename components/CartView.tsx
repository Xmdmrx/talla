"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import type { Dictionary, Locale } from "@/lib/i18n";

export default function CartView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const cart = useCart();
  const isAr = locale === "ar";

  if (cart.items.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="font-display text-2xl text-burgundy">{dict.cart.empty}</p>
        <p className="mt-3 text-sm text-charcoal/60">{dict.cart.emptyHint}</p>
        <Link
          href={`/${locale}/shop`}
          className="mt-8 inline-block bg-burgundy px-8 py-3.5 text-sm text-ivory hover:bg-burgundy-dark"
        >
          {dict.cart.continueShopping}
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
      <div className="divide-y divide-beige">
        {cart.items.map((item) => (
          <div key={item.variantId} className="flex gap-5 py-6">
            <img
              src={item.image ?? "/images/placeholder.svg"}
              alt={isAr ? item.nameAr : item.nameEn}
              className="h-32 w-24 bg-beige object-cover"
            />
            <div className="flex flex-1 flex-col">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Link
                    href={`/${locale}/product/${item.slug}`}
                    className="text-sm font-medium hover:text-burgundy"
                  >
                    {isAr ? item.nameAr : item.nameEn}
                  </Link>
                  <p className="mt-1.5 text-xs text-charcoal/60">
                    {dict.product.color}: {isAr ? item.colorAr : item.colorEn} · {dict.product.size}: {item.sizeLabel}
                  </p>
                </div>
                <p className="text-sm font-semibold text-burgundy">
                  {formatPrice(item.price * item.qty, locale)}
                </p>
              </div>
              <div className="mt-auto flex items-center justify-between">
                <div className="inline-flex items-center border border-beige">
                  <button
                    type="button"
                    className="px-3 py-1.5 leading-none hover:text-burgundy"
                    onClick={() => cart.updateQty(item.variantId, item.qty - 1)}
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-sm">{item.qty}</span>
                  <button
                    type="button"
                    className="px-3 py-1.5 leading-none hover:text-burgundy"
                    onClick={() => cart.updateQty(item.variantId, item.qty + 1)}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => cart.remove(item.variantId)}
                  className="text-xs text-charcoal/50 link-underline hover:text-burgundy"
                >
                  {dict.cart.remove}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* summary */}
      <aside className="h-fit border border-beige p-6">
        <h2 className="font-display text-xl text-burgundy">{dict.cart.title}</h2>
        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-charcoal/60">
              {dict.cart.subtotal} ({cart.count} {cart.count === 1 ? dict.cart.item : dict.cart.items})
            </dt>
            <dd>{formatPrice(cart.subtotal, locale)}</dd>
          </div>
          <div className="flex justify-between border-t border-beige pt-3 text-base font-semibold">
            <dt>{dict.cart.total}</dt>
            <dd className="text-burgundy">{formatPrice(cart.subtotal, locale)}</dd>
          </div>
        </dl>
        <p className="mt-4 text-xs leading-6 text-charcoal/50">
          {isAr
            ? "يتم حساب الشحن والخصومات في الخطوة التالية عند إتمام الطلب."
            : "Shipping and discounts are calculated at checkout."}
        </p>
        <button
          type="button"
          className="mt-6 w-full bg-burgundy py-3.5 text-sm tracking-wide text-ivory hover:bg-burgundy-dark"
          title={isAr ? "الخطوة التالية في المرحلة ٣" : "Next step in Phase 3"}
        >
          {dict.cart.checkout}
        </button>
      </aside>
    </div>
  );
}
