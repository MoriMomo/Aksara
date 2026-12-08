import type { MetadataRoute } from "next";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { locales } from "@/i18n/config";

const STATIC_PATHS = [
  "",
  "/shop",
  "/custom-order",
  "/about",
  "/contact",
  "/terms",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = STATIC_PATHS.flatMap((path) =>
    locales.map((locale) => ({
      url: `${site.url}/${locale}${path}`,
      changeFrequency: (path === "" || path === "/shop"
        ? "weekly"
        : "monthly") as "weekly" | "monthly",
      priority: path === "" ? 1.0 : path === "/shop" ? 0.9 : 0.7,
      alternates: {
        languages: {
          en: `${site.url}/en${path}`,
          id: `${site.url}/id${path}`,
        },
      },
    })),
  );

  const productEntries = products.flatMap((product) =>
    locales.map((locale) => ({
      url: `${site.url}/${locale}/shop/${product.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.85,
      alternates: {
        languages: {
          en: `${site.url}/en/shop/${product.slug}`,
          id: `${site.url}/id/shop/${product.slug}`,
        },
      },
    })),
  );

  return [...staticEntries, ...productEntries];
}
