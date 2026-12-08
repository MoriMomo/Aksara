import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo";
import { products } from "@/content/products";
import { ProductCard } from "@/components/ProductCard";
import { ScrollReveal, ScrollStagger } from "@/components/Motion";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/shop">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "/shop",
    title: dict.shop.title,
    description: dict.shop.intro,
    image: products[0].images[0],
  });
}

export default async function ShopPage({ params }: PageProps<"/[locale]/shop">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-16 lg:px-10">
      <ScrollReveal className="max-w-2xl">
        <p className="eyebrow">LUC3NTTHINGS</p>
        <h1 className="mt-2 font-serif text-4xl font-medium sm:text-5xl">
          {dict.shop.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-taupe">
          {dict.shop.intro}
        </p>
        <p className="mt-2 text-sm font-medium text-clay">
          {dict.shop.commercialNote}
        </p>
      </ScrollReveal>

      <ScrollStagger className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
        {products.map((product) => (
          <div key={product.slug} data-stagger-item>
            <ProductCard
              product={product}
              locale={locale}
              dict={dict.shop}
            />
          </div>
        ))}
      </ScrollStagger>
    </div>
  );
}
