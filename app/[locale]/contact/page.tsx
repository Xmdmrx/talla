import { getDict } from "@/lib/i18n";
import { InstagramIcon, WhatsAppIcon } from "@/components/BrandIcons";

export const metadata = { title: "Contact Us" };

const WHATSAPP = "https://wa.me/201000005340";
const INSTAGRAM = "https://instagram.com/talla.eg";
const PHONE_DISPLAY = "+20 100 000 5340";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const d = getDict(locale);
  const isAr = locale === "ar";

  const channels = [
    {
      href: WHATSAPP,
      icon: WhatsAppIcon,
      title: d.footer.whatsapp,
      sub: PHONE_DISPLAY,
      caption: isAr ? "ابدئي محادثة في أي وقت" : "Start a chat anytime",
      dir: "ltr" as const,
    },
    {
      href: INSTAGRAM,
      icon: InstagramIcon,
      title: d.footer.instagram,
      sub: "@talla.eg",
      caption: isAr ? "شوفي آخر الإطلالات أولًا" : "See the latest looks first",
      dir: "ltr" as const,
    },
  ];

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="font-display text-center text-4xl text-burgundy">{d.nav.contact}</h1>
      <p className="mt-4 text-center text-sm leading-8 text-charcoal/70">
        {isAr
          ? "أسرع طريقة للتواصل هي واتساب، أو تابعينا على إنستجرام لأحدث الإطلالات."
          : "The fastest way to reach us is WhatsApp, or follow us on Instagram for the latest looks."}
      </p>

      <div className="mx-auto mt-10 grid max-w-md gap-4 sm:grid-cols-2">
        {channels.map((c) => (
          <a
            key={c.title}
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-3 border border-beige bg-white/50 px-6 py-8 text-center transition-colors hover:border-burgundy"
          >
            <c.icon className="h-8 w-8 text-burgundy" />
            <span className="text-sm font-semibold text-charcoal group-hover:text-burgundy">
              {c.title}
            </span>
            <span className="text-xs text-charcoal/60" dir={c.dir}>
              {c.sub}
            </span>
            <span className="mt-1 text-xs text-charcoal/45">{c.caption}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
