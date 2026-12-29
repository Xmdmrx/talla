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
      <p className="mt-10 text-sm text-charcoal/60">
        {isAr ? "قنوات التواصل الرسمية سيتم الإعلان عنها عند الإطلاق." : "Official contact channels will be announced at launch."}
      </p>
    </div>
  );
}
