import type { Metadata } from "next";
import { Alexandria } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { getDict, isLocale, dir, locales } from "@/lib/i18n";
import { CartProvider } from "@/lib/cart";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  variable: "--font-alexandria",
  display: "swap",
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDict(locale);
  return {
    title: {
      default: `${d.brand} — ${d.brandTagline}`,
      template: `%s | ${d.brand}`,
    },
    description: d.footer.aboutText,
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);

  return (
    <html lang={locale} dir={dir(locale)} suppressHydrationWarning>
      <body
        className={`${alexandria.variable} min-h-screen antialiased`}
      >
        <CartProvider>
          <Header locale={locale} dict={d} />
          <main className="min-h-[60vh]">{children}</main>
          <Footer locale={locale} dict={d} />
        </CartProvider>
      </body>
    </html>
  );
}
