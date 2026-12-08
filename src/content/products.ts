import type { Localized } from "@/i18n/config";

export type Product = {
  slug: string;
  name: Localized;
  tagline: Localized;
  description: Localized;
  /** Retail starting price in IDR; null means "Price on request" via WhatsApp. */
  priceFrom: number | null;
  /** Primary catalog image + additional gallery angles. */
  images: string[];
  /** Styled / alternate hover image shown on catalog card hover. */
  hoverImage: string;
  specs: {
    dimensions: string;
    weightKg: number;
    material: Localized;
  };
  rattanOptions: string[];
  fabricOptions: string[];
  /** Optional .glb path under public/ (e.g. "/models/akarsa-chair.glb"). */
  model3d?: {
    src?: string;
    scale?: number;
    camera?: [number, number, number];
  };
};

export const products: Product[] = [
  {
    slug: "akarsa-chair",
    name: { en: "Akarsa Lounge Chair", id: "Kursi Santai Akarsa" },
    tagline: {
      en: "Natural rattan spindles, lacquered frame, woven seat",
      id: "Sandaran rotan natural, rangka pernis, dudukan tenun",
    },
    description: {
      en: "Akarsa pairs natural bent rattan backrest spindles with bundled lacquered legs and a tailored woven seat cushion. Light enough to move with the sun, grounded enough for everyday living rooms and quiet cafés.",
      id: "Akarsa memadukan sandaran rotan natural dengan kaki rotan berbalut dan bantalan duduk tenun. Ringan untuk dipindahkan mengikuti cahaya, namun kokoh untuk ruang keluarga maupun kafe yang tenang.",
    },
    priceFrom: 3850000, // placeholder retail price — update with final client pricing
    images: [
      "/images/akarsa-chair/1.webp",
      "/images/akarsa-chair/2.webp",
      "/images/akarsa-chair/3.webp",
      "/images/akarsa-chair/4.webp",
      "/images/akarsa-chair/detail.webp",
    ],
    hoverImage: "/images/akarsa-chair/2.webp",
    specs: {
      dimensions: "W 74 × D 78 × H 76 cm (TBD)",
      weightKg: 8.5,
      material: {
        en: "Natural rattan, lacquered rattan frame, woven upholstery cushion",
        id: "Rotan natural, rangka rotan pernis, bantalan kain tenun",
      },
    },
    rattanOptions: ["olive-lacquer", "natural-rattan", "warm-honey", "smoked-ash"],
    fabricOptions: ["mustard-weave", "oatmeal-boucle", "sage-linen", "terracotta-canvas"],
  },
  {
    slug: "orlo-chair",
    name: { en: "Orlo Armchair", id: "Kursi Lengan Orlo" },
    tagline: {
      en: "Stained ash frame, brass spindles & leather pocket",
      id: "Rangka kayu ash, jeruji kuningan & saku kulit",
    },
    description: {
      en: "Crafted with a dark stained ash frame, sculptural side discs, and warm brass-toned spindles. Complete with plush chenille cushions and a saddle-stitched leather magazine pocket on the side.",
      id: "Dibuat dengan rangka kayu ash berwarna gelap, panel samping bundar, dan jeruji bernuansa kuningan hangat. Dilengkapi bantalan chenille empuk serta saku majalah kulit di sisi kursi.",
    },
    priceFrom: 4950000, // placeholder retail price — update with final client pricing
    images: [
      "/images/orlo-chair/dscf3932.webp",
      "/images/orlo-chair/dscf3943.webp",
      "/images/orlo-chair/dscf3915.webp",
      "/images/orlo-chair/dscf3916.webp",
      "/images/orlo-chair/dscf3921.webp",
      "/images/orlo-chair/dscf3922.webp",
      "/images/orlo-chair/dscf3924.webp",
      "/images/orlo-chair/dscf3925.webp",
    ],
    hoverImage: "/images/orlo-chair/dscf3943.webp",
    specs: {
      dimensions: "W 78 × D 82 × H 79 cm (TBD)",
      weightKg: 14,
      material: {
        en: "Stained ash wood, brass-finished spindles, chenille fabric, genuine leather pocket",
        id: "Kayu ash finishing gelap, jeruji kuningan, kain chenille, saku kulit asli",
      },
    },
    rattanOptions: ["smoked-ash", "warm-honey", "natural-rattan"],
    fabricOptions: ["indigo-plaid", "oatmeal-boucle", "espresso-chenille", "mustard-weave"],
  },
  {
    slug: "memphis-stool",
    name: { en: "Block Stool & Side Table", id: "Stool & Meja Samping Block" },
    tagline: {
      en: "Lacquered wood with integrated magazine slot",
      id: "Kayu pernis dengan slot majalah terintegrasi",
    },
    description: {
      en: "A playful architectural accent that works equally well as an occasional stool or bedside table. Features arched black legs, a geometric hand-painted top, and a carved lower slot for books and magazines.",
      id: "Aksen arsitektural yang berfungsi sebagai stool maupun meja samping. Menampilkan kaki melengkung hitam mengilap, permukaan bermotif geometris, dan slot bawah untuk buku serta majalah.",
    },
    priceFrom: 1850000, // placeholder retail price — update with final client pricing
    images: [
      "/images/stool/edited.webp",
      "/images/stool/raw.webp",
    ],
    hoverImage: "/images/stool/raw.webp",
    specs: {
      dimensions: "W 48 × D 36 × H 45 cm (TBD)",
      weightKg: 6.5,
      material: {
        en: "Lacquered solid wood and engineered timber",
        id: "Kayu solid dan kayu olahan dengan finishing pernis",
      },
    },
    rattanOptions: ["smoked-ash", "natural-rattan", "olive-lacquer"],
    fabricOptions: ["oatmeal-boucle", "terracotta-canvas"],
  },
  {
    slug: "pagoda-kiosk",
    name: { en: "Pagoda Café Kiosk", id: "Kios Kafe Pagoda" },
    tagline: {
      en: "Bespoke commercial beverage & food pavilion",
      id: "Paviliun komersial custom untuk minuman & makanan",
    },
    description: {
      en: "Designed for hospitality spaces and pop-up cafés. Combines a pitched tiled roof, slatted timber cladding, brass lattice medallions, and an integrated stainless-steel service counter.",
      id: "Dirancang untuk ruang komersial dan kafe pop-up. Memadukan atap genteng, dinding kisi kayu, ornamen kisi kuningan, serta meja saji stainless steel terintegrasi.",
    },
    priceFrom: null,
    images: [
      "/images/food-stall/2-perspective.webp",
      "/images/food-stall/1-perspective.webp",
      "/images/food-stall/iso.webp",
      "/images/food-stall/pot-front.webp",
      "/images/food-stall/pot-side.webp",
      "/images/food-stall/front.webp",
    ],
    hoverImage: "/images/food-stall/iso.webp",
    specs: {
      dimensions: "Custom — approx. W 300 × D 220 × H 280 cm (TBD)",
      weightKg: 350,
      material: {
        en: "Slatted timber, tiled roof panels, brass lattice, stainless steel counter",
        id: "Kisi kayu, panel atap genteng, ornamen kuningan, meja stainless steel",
      },
    },
    rattanOptions: ["warm-honey", "smoked-ash", "natural-rattan"],
    fabricOptions: ["terracotta-canvas", "oatmeal-boucle", "espresso-chenille"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
