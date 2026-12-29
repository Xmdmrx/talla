import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { InstagramIcon, WhatsAppIcon } from "@/components/BrandIcons";

export default function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="border-t border-beige bg-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 overflow-hidden px-4 py-16 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold tracking-[0.3em] text-burgundy">TALLA</p>
          <p className="mt-1 text-[10px] tracking-[0.4em] text-burgundy">{dict.brandTagline.toUpperCase()}</p>
          <p className="mt-4 text-sm leading-7 text-charcoal/70">{dict.footer.aboutText}</p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold tracking-wide">{dict.footer.support}</h4>
          <ul className="space-y-2.5 text-sm text-charcoal/70">
            <li><Link href={`/${locale}/contact`} className="link-underline">{dict.nav.contact}</Link></li>
            <li>
              <a href="https://wa.me/201000005340" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 link-underline">
                <WhatsAppIcon className="h-4 w-4 text-burgundy" /> {dict.footer.whatsapp}
              </a>
            </li>
            <li>
              <a href="https://instagram.com/talla.eg" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 link-underline">
                <InstagramIcon className="h-4 w-4 text-burgundy" /> {dict.footer.instagram}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold tracking-wide">{dict.footer.info}</h4>
          <ul className="space-y-2.5 text-sm text-charcoal/70">
            <li><Link href={`/${locale}/shipping`} className="link-underline">{dict.footer.shipping}</Link></li>
            <li><Link href={`/${locale}/returns`} className="link-underline">{dict.footer.returns}</Link></li>
            <li><Link href={`/${locale}/privacy`} className="link-underline">{dict.footer.privacy}</Link></li>
            <li><Link href={`/${locale}/terms`} className="link-underline">{dict.footer.terms}</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-beige py-4 text-center text-xs text-charcoal/50">
        © TALLA — {dict.footer.rights} · {dict.misc.demoNote}
      </div>
    </footer>
  );
}
