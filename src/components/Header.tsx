"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const { openCart, totalCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const otherLocale: Locale = locale === "en" ? "id" : "en";
  const switchedPath = pathname.replace(`/${locale}`, `/${otherLocale}`) || `/${otherLocale}`;

  const navLinks = [
    { href: `/${locale}/shop`, label: dict.nav.shop },
    { href: `/${locale}/custom-order`, label: dict.nav.custom },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-bone/95 text-charcoal backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Desktop left nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors duration-150 ${
                  active ? "font-medium text-charcoal" : "text-charcoal/75 hover:text-charcoal"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="text-sm font-medium text-charcoal md:hidden"
        >
          {menuOpen ? dict.nav.close : dict.nav.menu}
        </button>

        {/* Center wordmark */}
        <Link
          href={`/${locale}`}
          className="font-serif text-xl font-medium tracking-[0.08em] text-charcoal sm:text-2xl"
        >
          LUC3NTTHINGS
        </Link>

        {/* Right: Language toggle + Cart */}
        <div className="flex items-center gap-5 text-sm">
          <Link
            href={switchedPath}
            className="text-charcoal/75 transition-colors duration-150 hover:text-charcoal"
          >
            <span className={locale === "en" ? "font-medium text-charcoal" : ""}>
              EN
            </span>
            <span className="mx-1.5 text-charcoal/25">/</span>
            <span className={locale === "id" ? "font-medium text-charcoal" : ""}>
              ID
            </span>
          </Link>

          <button
            type="button"
            onClick={openCart}
            className="font-medium text-charcoal tabular-nums transition-colors duration-150 hover:text-clay"
          >
            {dict.nav.cart} ({totalCount})
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <nav className="flex flex-col gap-4 border-t border-charcoal/10 bg-bone px-6 py-6 text-charcoal md:hidden">
          <Link
            href={`/${locale}`}
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium"
          >
            {dict.nav.home}
          </Link>
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
