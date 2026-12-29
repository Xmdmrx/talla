import { getDict } from "@/lib/i18n";

export const metadata = { title: "Contact Us" };

const WHATSAPP = "https://wa.me/201000005340";
const INSTAGRAM = "https://instagram.com/talla.eg";
const PHONE_DISPLAY = "+20 100 000 5340";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const d = getDict(locale);
  const isAr = locale === "ar";

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <h1 className="font-display text-4xl text-burgundy">{d.nav.contact}</h1>
      <p className="mt-4 text-sm leading-8 text-charcoal/70">
        {isAr
          ? "أسرع طريقة للتواصل هي واتساب، أو تابعينا على إنستجرام لأحدث الإطلالات."
          : "The fastest way to reach us is WhatsApp, or follow us on Instagram for the latest looks."}
      </p>

      <div className="mt-10 flex flex-col items-center gap-4">
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-burgundy px-8 py-3.5 text-sm text-ivory hover:bg-burgundy-dark"
        >
          {d.footer.whatsapp} — <span dir="ltr">{PHONE_DISPLAY}</span>
        </a>
        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline text-sm text-charcoal/70"
          dir="ltr"
        >
          @talla.eg — Instagram
        </a>
      </div>
    </div>
  );
}
