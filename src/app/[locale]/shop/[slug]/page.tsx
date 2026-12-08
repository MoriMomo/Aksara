import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getProductBySlug, products } from "@/content/products";
import { ProductDetailInteractive } from "@/components/ProductDetailInteractive";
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
