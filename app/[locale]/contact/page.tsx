import { getDict } from "@/lib/i18n";

export const metadata = { title: "Contact Us" };

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const d = getDict(locale);
  const isAr = locale === "ar";

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <h1 className="font-display text-4xl text-burgundy">{d.nav.contact}</h1>
      <p className="mt-4 text-sm leading-8 text-charcoal/70">
        {isAr
          ? "فريق خدمة العملاء متاح يوميًا من ١٠ صباحًا حتى ١٠ مساءً. أسرع طريقة للتواصل هي واتساب."
          : "Our customer care team is available daily from 10 AM to 10 PM. WhatsApp is the fastest way to reach us."}
      </p>
      <div className="mt-10 flex flex-col items-center gap-4">
        <a
          href="https://wa.me/201000000000"
          className="inline-flex items-center gap-2 bg-burgundy px-8 py-3.5 text-sm text-ivory hover:bg-burgundy-dark"
        >
          {d.footer.whatsapp} — <span dir="ltr">+20 100 000 0000</span>
        </a>
        <a href="mailto:hello@talla.eg" className="link-underline text-sm text-charcoal/70" dir="ltr">
          hello@talla.eg
        </a>
        <p className="text-xs text-charcoal/50">
          {isAr ? "القاهرة، مصر" : "Cairo, Egypt"}
        </p>
      </div>
    </div>
  );
}
