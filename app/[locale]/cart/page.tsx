import { getDict } from "@/lib/i18n";
import CartView from "@/components/CartView";

export const metadata = { title: "Cart" };

export default async function CartPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const d = getDict(locale);
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display mb-8 text-3xl text-burgundy">{d.cart.title}</h1>
      <CartView locale={locale as "ar" | "en"} dict={d} />
    </div>
  );
}
