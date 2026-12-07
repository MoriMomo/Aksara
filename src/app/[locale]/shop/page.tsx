import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { products } from "@/content/products";
import { ProductCard } from "@/components/ProductCard";

export default async function ShopPage({ params }: PageProps<"/[locale]/shop">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-16 lg:px-10">
      <div className="max-w-2xl">
        <p className="eyebrow">LUC3NTTHINGS</p>
        <h1 className="mt-2 font-serif text-4xl font-normal sm:text-5xl">
          {dict.shop.title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-taupe">
          {dict.shop.intro}
        </p>
        <p className="mt-2 text-xs text-clay">{dict.shop.commercialNote}</p>
      </div>

      <div className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
        {products.map((product) => (
          <ProductCard
            key={product.slug}
            product={product}
            locale={locale}
            dict={dict.shop}
          />
        ))}
      </div>
    </div>
  );
}
