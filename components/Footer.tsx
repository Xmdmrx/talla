import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";

export default function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="border-t border-beige bg-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl font-semibold tracking-[0.3em] text-burgundy">TALLA</p>
          <p className="mt-1 text-[10px] tracking-[0.4em] text-gold">{dict.brandTagline.toUpperCase()}</p>
          <p className="mt-4 text-sm leading-7 text-charcoal/70">{dict.footer.aboutText}</p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold tracking-wide">{dict.footer.support}</h4>
          <ul className="space-y-2.5 text-sm text-charcoal/70">
            <li><Link href={`/${locale}/contact`} className="link-underline">{dict.nav.contact}</Link></li>
            <li><a href="https://wa.me/201000000000" className="link-underline" dir="ltr">{dict.footer.whatsapp}</a></li>
            <li><a href="tel:+201000000000" className="link-underline" dir="ltr">+20 100 000 0000</a></li>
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

        <div>
          <h4 className="mb-4 text-sm font-semibold tracking-wide">{dict.footer.follow}</h4>
          <div className="flex gap-3">
            {["Instagram", "Facebook", "TikTok"].map((s) => (
              <a key={s} href="#" aria-label={s} className="flex h-9 w-9 items-center justify-center rounded-full border border-beige text-xs text-charcoal/70 hover:border-burgundy hover:text-burgundy">
                {s[0]}
              </a>
            ))}
          </div>
          <p className="mt-6 text-xs text-charcoal/50">{dict.footer.payments}</p>
          <div className="mt-2 flex gap-2 text-[10px] tracking-wider text-charcoal/60">
            {["VISA", "MASTERCARD", "MEEZA", "COD"].map((p) => (
              <span key={p} className="rounded border border-beige px-2 py-1">{p}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-beige py-4 text-center text-xs text-charcoal/50">
        © TALLA — {dict.footer.rights} · {dict.misc.demoNote}
      </div>
    </footer>
  );
}
