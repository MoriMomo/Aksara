"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useCart } from "./CartProvider";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const { openCart, totalCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const otherLocale: Locale = locale === "en" ? "id" : "en";
  const switchedPath =
    pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${otherLocale}`) ||
    `/${otherLocale}`;

  const navLinks = [
    { href: `/${locale}/shop`, label: dict.nav.shop },
    { href: `/${locale}/custom-order`, label: dict.nav.custom },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-bone/95 text-charcoal backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Desktop left nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors duration-150 ${
                  active
                    ? "font-medium text-charcoal"
                    : "text-charcoal/75 hover:text-charcoal"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu button (44x44 touch target) */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? dict.nav.close : dict.nav.menu}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] text-charcoal md:hidden"
        >
          {menuOpen ? (
            <X size={20} strokeWidth={1.5} />
          ) : (
            <Menu size={20} strokeWidth={1.5} />
          )}
        </button>

        {/* Center wordmark */}
        <Link
          href={`/${locale}`}
          translate="no"
          className="font-serif text-xl font-medium tracking-[0.08em] text-charcoal sm:text-2xl"
        >
          LUC3NTTHINGS
        </Link>

        {/* Right: Language toggle + Cart */}
        <div className="flex items-center gap-3 text-sm sm:gap-5">
          <Link
            href={switchedPath}
            className="inline-flex min-h-[44px] items-center px-1.5 text-charcoal/75 transition-colors duration-150 hover:text-charcoal"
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
            className="hidden min-h-[44px] items-center font-medium text-charcoal tabular-nums transition-colors duration-150 hover:text-clay md:inline-flex"
          >
            {dict.nav.cart} ({totalCount})
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <nav className="flex flex-col border-t border-charcoal/10 bg-bone px-4 py-4 text-charcoal md:hidden">
          <Link
            href={`/${locale}`}
            onClick={() => setMenuOpen(false)}
            className="flex min-h-[44px] items-center px-2 text-base font-medium"
          >
            {dict.nav.home}
          </Link>
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center px-2 text-base font-medium"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
