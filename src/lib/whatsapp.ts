import { site } from "@/content/site";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatIDR } from "./format";

export type CartItem = {
  id: string;
  slug: string;
  name: string;
  priceFrom: number | null;
  rattan: string;
  fabric: string;
  qty: number;
  note?: string;
  image: string;
};

export type CustomerDetails = {
  name: string;
  address: string;
  city: string;
  note?: string;
};

export type CustomOrderDetails = {
  productName: string;
  rattan: string;
  fabric: string;
  qty: number;
  details: string;
  customerName: string;
  city: string;
};

export function cartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, it) => sum + (it.priceFrom ?? 0) * it.qty, 0);
}

export function buildOrderMessage(
  items: CartItem[],
  customer: CustomerDetails,
  wa: Dictionary["wa"],
): string {
  const lines = items.map((it, idx) => {
    const price = it.priceFrom !== null ? formatIDR(it.priceFrom * it.qty) : wa.priceOnRequest;
    const base = `${idx + 1}. ${it.name} — ${wa.rattan}: ${it.rattan}, ${wa.fabric}: ${it.fabric}, ${wa.qty}: ${it.qty} (${price})`;
    return it.note ? `${base}\n   ${wa.notes}: ${it.note}` : base;
  });

  const sub = cartSubtotal(items);
  return [
    wa.orderIntro,
    ...lines,
    "",
    sub > 0 ? `${wa.subtotal}: ${formatIDR(sub)}` : "",
    `${wa.name}: ${customer.name}`,
    `${wa.address}: ${customer.address}, ${customer.city}`,
    customer.note ? `${wa.notes}: ${customer.note}` : "",
    "",
    wa.closing,
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildCustomOrderMessage(
  order: CustomOrderDetails,
  wa: Dictionary["wa"],
): string {
  return [
    wa.customIntro,
    `• ${order.productName} (${wa.qty}: ${order.qty})`,
    `• ${wa.rattan}: ${order.rattan}`,
    `• ${wa.fabric}: ${order.fabric}`,
    order.details ? `• ${wa.details}: ${order.details}` : "",
    "",
    `${wa.name}: ${order.customerName}`,
    order.city ? `${wa.address}: ${order.city}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildProductAskMessage(productName: string, wa: Dictionary["wa"]): string {
  return `${wa.askIntro} ${productName}.`;
}

export function buildContactMessage(name: string, message: string, wa: Dictionary["wa"]): string {
  return [wa.contactIntro, `${wa.name}: ${name}`, message].filter(Boolean).join("\n");
}

export function waLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
