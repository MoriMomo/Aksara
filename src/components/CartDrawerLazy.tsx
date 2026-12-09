"use client";

import dynamic from "next/dynamic";
import { useCart } from "./CartProvider";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";

const CartDrawer = dynamic(
  () => import("./CartDrawer").then((m) => m.CartDrawer),
  { ssr: false },
);

export function CartDrawerLazy({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const { isOpen } = useCart();
  if (!isOpen) return null;
  return <CartDrawer locale={locale} dict={dict} />;
}
