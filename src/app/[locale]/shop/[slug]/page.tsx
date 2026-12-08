import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getProductBySlug, products } from "@/content/products";
import { formatIDR } from "@/lib/format";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductConfigurator } from "@/components/ProductConfigurator";
import { ProductCard } from "@/components/ProductCard";
import { ScrollReveal, ScrollStagger } from "@/components/Motion";

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    products.map((product) => ({ locale, slug: product.slug })),
  );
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

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-10 md:pb-24 md:pt-12 lg:px-10">
      <Link
        href={`/${locale}/shop`}
        className="eyebrow inline-block transition-colors duration-150 hover:text-charcoal"
      >
        ← {dict.product.back}
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <ProductGallery images={product.images} alt={product.name[locale]} />
        </div>

        <div className="lg:col-span-5">
          <h1 className="font-serif text-4xl font-medium sm:text-5xl">
            {product.name[locale]}
          </h1>
          <p className="mt-2 text-base text-taupe">{product.tagline[locale]}</p>

          <p className="mt-6 font-serif text-2xl font-medium text-charcoal tabular-nums">
            {product.priceFrom !== null
              ? `${dict.shop.priceFrom} ${formatIDR(product.priceFrom)}`
              : dict.shop.priceOnRequest}
          </p>
          <p className="mt-1 text-sm font-medium text-clay">{dict.shop.commercialNote}</p>

          <p className="mt-6 text-base leading-relaxed text-charcoal/90">
            {product.description[locale]}
          </p>

          <div className="my-8 border-t border-charcoal/10 pt-8">
            <ProductConfigurator product={product} locale={locale} dict={dict} />
          </div>

          <div className="border-t border-charcoal/10 pt-8">
            <h2 className="eyebrow">{dict.product.specs}</h2>
            <dl className="mt-4 divide-y divide-charcoal/10 text-base">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-taupe">{dict.product.dimensions}</dt>
                <dd className="text-right tabular-nums">{product.specs.dimensions}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-taupe">{dict.product.weight}</dt>
                <dd className="text-right tabular-nums">{product.specs.weightKg} kg</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="shrink-0 text-taupe">{dict.product.material}</dt>
                <dd className="text-right">{product.specs.material[locale]}</dd>
              </div>
            </dl>
            <p className="mt-4 text-sm leading-relaxed text-taupe">
              {dict.product.madeToOrder}
            </p>
          </div>
        </div>
      </div>

      {others.length > 0 && (
        <section className="mt-24 border-t border-charcoal/10 pt-16">
          <ScrollReveal>
            <h2 className="font-serif text-3xl font-medium">{dict.product.more}</h2>
          </ScrollReveal>
          <ScrollStagger className="mt-10 grid gap-10 md:grid-cols-2">
            {others.map((p) => (
              <div key={p.slug} data-stagger-item>
                <ProductCard
                  product={p}
                  locale={locale}
                  dict={dict.shop}
                />
              </div>
            ))}
          </ScrollStagger>
        </section>
      )}
    </div>
  );
}
