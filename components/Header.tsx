"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import type { Dictionary, Locale } from "@/lib/i18n";

type NavItem = { label: string; href: string };

export default function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  const nav: NavItem[] = [
    { label: dict.nav.home, href: `/${locale}` },
    { label: dict.nav.shop, href: `/${locale}/shop` },
    { label: dict.nav.newArrivals, href: `/${locale}/shop?sort=newest` },
    { label: dict.nav.bestSellers, href: `/${locale}/shop?sort=best` },
    { label: dict.nav.collections, href: `/${locale}/collections` },
    { label: dict.nav.offers, href: `/${locale}/shop?sale=1` },
    { label: dict.nav.about, href: `/${locale}/about` },
    { label: dict.nav.contact, href: `/${locale}/contact` },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-beige bg-ivory/95 backdrop-blur">
      {/* Announcement bar */}
      <div className="bg-burgundy px-4 py-2 text-center text-xs tracking-wide text-ivory">
        {locale === "ar"
          ? "شحن مجاني للطلبات فوق ١٥٠٠ جنيه — الدفع التجريبي متاح الآن"
          : "Free shipping on orders over EGP 1,500 — Demo checkout now live"}
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        {/* mobile menu button */}
        <button
          className="flex h-10 w-10 items-center justify-center lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>

        {/* logo */}
        <Link href={`/${locale}`} className="flex flex-col items-center lg:items-start">
          <span className="font-display text-2xl font-semibold tracking-[0.35em] text-burgundy">
            TALLA
          </span>
          <span className="text-[9px] tracking-[0.45em] text-gold">
            {dict.brandTagline.toUpperCase()}
          </span>
        </Link>

        {/* desktop nav */}
        <nav className="hidden items-center gap-7 text-sm lg:flex">
          {nav.map((item) => (
            <Link key={item.href + item.label} href={item.href} className="link-underline text-charcoal/80 hover:text-burgundy">
              {item.label}
            </Link>
          ))}
        </nav>

        {/* actions */}
        <div className="flex items-center gap-5">
          <Link href={`/${locale}/search`} aria-label="Search" className="hover:text-burgundy">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
          </Link>
          <Link href={`/${locale}/cart`} aria-label={dict.cart.title} className="relative hover:text-burgundy">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 7h12l-1 13H7L6 7z" />
              <path d="M9 7a3 3 0 016 0" />
            </svg>
            {count > 0 && (
              <span className="absolute -top-2 -end-2 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-burgundy px-1 text-[10px] text-ivory">
                {count}
              </span>
            )}
          </Link>
          <LocaleSwitch current={locale} />
        </div>
      </div>

      {/* mobile nav */}
      {open && (
        <nav className="border-t border-beige bg-ivory px-4 py-3 lg:hidden">
          {nav.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-sm text-charcoal/80"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function LocaleSwitch({ current }: { current: Locale }) {
  return (
    <div className="hidden items-center gap-1 text-xs sm:flex">
      <Link href={`/ar`} className={current === "ar" ? "font-semibold text-burgundy" : "text-charcoal/50"}>
        ع
      </Link>
      <span className="text-charcoal/30">|</span>
      <Link href={`/en`} className={current === "en" ? "font-semibold text-burgundy" : "text-charcoal/50"}>
        EN
      </Link>
    </div>
  );
}
