"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Armchair, Home, ShoppingBag, SlidersHorizontal } from "lucide-react";
import { useCart } from "./CartProvider";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";

export function MobileBottomNav({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const pathname = usePathname();
  const { openCart, totalCount } = useCart();

  // Hide on Product Detail where the sticky price + Add to cart bar sits at the bottom
  if (/^\/(en|id)\/shop\/[^/]+/.test(pathname)) {
    return null;
  }

  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const isShop = pathname === `/${locale}/shop`;
  const isCustom = pathname.startsWith(`/${locale}/custom-order`);

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-charcoal/10 bg-bone/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm md:hidden"
    >
      <div className="grid grid-cols-4">
        <Link
          href={`/${locale}`}
          className={`flex min-h-[56px] flex-col items-center justify-center gap-1 text-xs transition-colors duration-150 ${
            isHome ? "font-medium text-charcoal" : "text-taupe"
          }`}
        >
          <Home size={18} strokeWidth={1.5} />
          <span>{dict.nav.home}</span>
        </Link>

        <Link
          href={`/${locale}/shop`}
          className={`flex min-h-[56px] flex-col items-center justify-center gap-1 text-xs transition-colors duration-150 ${
            isShop ? "font-medium text-charcoal" : "text-taupe"
          }`}
        >
          <Armchair size={18} strokeWidth={1.5} />
          <span>{dict.nav.shop}</span>
        </Link>

        <Link
          href={`/${locale}/custom-order`}
          className={`flex min-h-[56px] flex-col items-center justify-center gap-1 text-xs transition-colors duration-150 ${
            isCustom ? "font-medium text-charcoal" : "text-taupe"
          }`}
        >
          <SlidersHorizontal size={18} strokeWidth={1.5} />
          <span>{locale === "id" ? "Custom" : "Custom"}</span>
        </Link>

        <button
          type="button"
          onClick={openCart}
          className="flex min-h-[56px] flex-col items-center justify-center gap-1 text-xs text-taupe transition-colors duration-150 hover:text-charcoal"
        >
          <span className="relative inline-flex items-center">
            <ShoppingBag size={18} strokeWidth={1.5} />
            {totalCount > 0 && (
              <span className="ml-1 text-[11px] font-medium text-charcoal tabular-nums">
                {totalCount}
              </span>
            )}
          </span>
          <span>{dict.nav.cart}</span>
        </button>
      </div>
    </nav>
  );
}
