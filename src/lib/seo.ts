import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  image = "/images/orlo-chair/dscf3932.webp",
  absoluteTitle = false,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  absoluteTitle?: boolean;
}): Metadata {
  const normalized = path.startsWith("/") || path === "" ? path : `/${path}`;
  const canonicalPath = `/${locale}${normalized}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: `/en${normalized}`,
        id: `/id${normalized}`,
        "x-default": `/en${normalized}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${site.url}${canonicalPath}`,
      siteName: site.name,
      locale: locale === "id" ? "id_ID" : "en_US",
      type: "website",
      images: [
        {
          url: image,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
