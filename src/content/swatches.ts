import type { Localized } from "@/i18n/config";

export type Swatch = {
  id: string;
  name: Localized;
  hex: string;
};

export const rattanSwatches: Swatch[] = [
  {
    id: "natural-rattan",
    name: { en: "Natural Rattan", id: "Rotan Natural" },
    hex: "#D5B88E",
  },
  {
    id: "olive-lacquer",
    name: { en: "Olive Green Lacquer", id: "Rotan Hijau Olive" },
    hex: "#58684D",
  },
  {
    id: "warm-honey",
    name: { en: "Warm Honey", id: "Cokelat Madu" },
    hex: "#A87442",
  },
  {
    id: "smoked-ash",
    name: { en: "Smoked Ash", id: "Ash Gelap" },
    hex: "#463D36",
  },
];

export const fabricSwatches: Swatch[] = [
  {
    id: "mustard-weave",
    name: { en: "Mustard Weave", id: "Tenun Mustard" },
    hex: "#C89D3C",
  },
  {
    id: "oatmeal-boucle",
    name: { en: "Oatmeal Bouclé", id: "Bouclé Oatmeal" },
    hex: "#E5DDD0",
  },
  {
    id: "indigo-plaid",
    name: { en: "Indigo Cream Plaid", id: "Plaid Indigo Krem" },
    hex: "#5A6B7C",
  },
  {
    id: "sage-linen",
    name: { en: "Sage Linen", id: "Linen Sage" },
    hex: "#8A9482",
  },
  {
    id: "terracotta-canvas",
    name: { en: "Terracotta Canvas", id: "Kanvas Terakota" },
    hex: "#A9634B",
  },
  {
    id: "espresso-chenille",
    name: { en: "Espresso Chenille", id: "Chenille Espresso" },
    hex: "#4A3A31",
  },
];

export function findSwatch(list: Swatch[], id: string): Swatch | undefined {
  return list.find((s) => s.id === id);
}
