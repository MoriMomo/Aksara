import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getProductBySlug, products } from "@/content/products";
import { site } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";
import { ProductDetailInteractive } from "@/components/ProductDetailInteractive";
import { ProductCard } from "@/components/ProductCard";
import { ScrollReveal, ScrollStagger } from "@/components/Motion";

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    products.map((product) => ({ locale, slug: product.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/shop/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) return {};
  const product = getProductBySlug(slug);
  if (!product) return {};
  return buildPageMetadata({
    locale,
    path: `/shop/${product.slug}`,
    title: product.name[locale],
    description: `${product.tagline[locale]}. ${product.description[locale]}`,
    image: product.images[0],
  });
}

export default async function ProductDetailPage({
  params,
}: PageProps<"/[locale]/shop/[slug]">) {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();

  const product = getProductBySlug(slug);
  if (!product) notFound();

  const dict = await getDictionary(locale);
  const others = products.filter((p) => p.slug !== product.slug).slice(0, 2);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name[locale],
    description: product.description[locale],
    image: product.images.map((img) => `${site.url}${img}`),
    brand: { "@type": "Brand", name: site.name },
    material: product.specs.material[locale],
    weight: {
      "@type": "QuantitativeValue",
      value: product.specs.weightKg,
      unitCode: "KGM",
    },
    ...(product.priceFrom !== null
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            price: product.priceFrom,
            availability: "https://schema.org/MadeToOrder",
            url: `${site.url}/${locale}/shop/${product.slug}`,
          },
        }
      : {}),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: dict.nav.home,
        item: `${site.url}/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: dict.nav.shop,
        item: `${site.url}/${locale}/shop`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name[locale],
        item: `${site.url}/${locale}/shop/${product.slug}`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-10 md:pb-24 md:pt-12 lg:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Link
        href={`/${locale}/shop`}
        className="eyebrow inline-block transition-colors duration-150 hover:text-charcoal"
      >
        ← {dict.product.back}
      </Link>

      <ProductDetailInteractive
        product={product}
        locale={locale}
        dict={dict}
      />

      {others.length > 0 && (
        <section className="mt-24 border-t border-charcoal/10 pt-16">
          <ScrollReveal>
            <h2 className="font-serif text-3xl font-medium">
              {dict.product.more}
            </h2>
          </ScrollReveal>
          <ScrollStagger className="mt-10 grid gap-10 md:grid-cols-2">
            {others.map((p) => (
              <div key={p.slug} data-stagger-item>
                <ProductCard product={p} locale={locale} dict={dict.shop} />
              </div>
            ))}
          </ScrollStagger>
        </section>
      )}
    </div>
  );
}
