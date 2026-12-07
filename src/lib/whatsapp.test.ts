import { describe, expect, it } from "vitest";
import en from "../i18n/dictionaries/en.json";
import {
  buildCustomOrderMessage,
  buildOrderMessage,
  cartSubtotal,
  waLink,
  type CartItem,
} from "./whatsapp";

const sampleItems: CartItem[] = [
  {
    id: "akarsa-chair::Olive::Mustard::",
    slug: "akarsa-chair",
    name: "Akarsa Lounge Chair",
    priceFrom: 3850000,
    rattan: "Olive Green Lacquer",
    fabric: "Mustard Weave",
    qty: 2,
    image: "/images/akarsa-chair/1.webp",
  },
  {
    id: "pagoda-kiosk::Honey::Terracotta::",
    slug: "pagoda-kiosk",
    name: "Pagoda Café Kiosk",
    priceFrom: null,
    rattan: "Warm Honey",
    fabric: "Terracotta Canvas",
    qty: 1,
    image: "/images/food-stall/2-perspective.webp",
  },
];

describe("whatsapp helpers", () => {
  it("cartSubtotal sums priced items and ignores null-priced items", () => {
    expect(cartSubtotal(sampleItems)).toBe(7700000);
  });

  it("buildOrderMessage formats items, subtotal, customer, and closing", () => {
    const msg = buildOrderMessage(
      sampleItems,
      { name: "Tania", address: "Jl. Kemang 10", city: "Jakarta", note: "Lantai 2" },
      en.wa,
    );
    expect(msg).toMatch(/Akarsa Lounge Chair/);
    expect(msg).toMatch(/Olive Green Lacquer/);
    expect(msg).toMatch(/Mustard Weave/);
    expect(msg).toMatch(/7\.700\.000/);
    expect(msg).toMatch(/price on request/);
    expect(msg).toMatch(/Tania/);
    expect(msg).toMatch(/Jl\. Kemang 10, Jakarta/);
    expect(msg).toMatch(/Lantai 2/);
  });

  it("buildCustomOrderMessage includes all custom fields", () => {
    const msg = buildCustomOrderMessage(
      {
        productName: "Orlo Armchair",
        rattan: "Smoked Ash",
        fabric: "Oatmeal Bouclé",
        qty: 4,
        details: "For café lounge",
        customerName: "Budi",
        city: "Bandung",
      },
      en.wa,
    );
    expect(msg).toMatch(/Orlo Armchair \(Qty: 4\)/);
    expect(msg).toMatch(/Smoked Ash/);
    expect(msg).toMatch(/Oatmeal Bouclé/);
    expect(msg).toMatch(/For café lounge/);
    expect(msg).toMatch(/Budi/);
  });

  it("waLink encodes message for wa.me/6282353701038", () => {
    const url = waLink("Hello & Hi");
    expect(url).toBe("https://wa.me/6282353701038?text=Hello%20%26%20Hi");
  });
});
