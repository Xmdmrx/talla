import type { Locale } from "./i18n";

// Prices are stored in piasters; display in EGP
export function formatPrice(piasters: number, locale: Locale): string {
  const value = piasters / 100;
  const formatted = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
  return locale === "ar" ? `${formatted} جنيه` : `EGP ${formatted}`;
}

export function discountPercent(regular: number, sale: number | null): number | null {
  if (!sale || sale >= regular) return null;
  return Math.round((1 - sale / regular) * 100);
}
